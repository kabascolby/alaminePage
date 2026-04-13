const getPlainText = (richText = []) => {
  return richText.map((segment) => segment?.plain_text || '').join('').trim();
};

const readCarouselEntry = (page) => {
  const properties = page?.properties || {};
  const slideKey = properties.SlideKey?.select?.name || '';
  const imageUrl = properties.ImageUrl?.url || '';
  const order = properties.Order?.number || 0;
  const variant = properties.Variant?.number || 1;
  const titleEn = getPlainText(properties.TitleEN?.rich_text);
  const titleFr = getPlainText(properties.TitleFR?.rich_text);
  const subtitleEn = getPlainText(properties.SubtitleEN?.rich_text);
  const subtitleFr = getPlainText(properties.SubtitleFR?.rich_text);
  const ctaEn = getPlainText(properties.CtaEN?.rich_text);
  const ctaFr = getPlainText(properties.CtaFR?.rich_text);
  const link = properties.Link?.select?.name || 'contact';

  return {
    id: page.id,
    slideKey,
    imageUrl,
    order,
    variant,
    title: { en: titleEn, fr: titleFr },
    subtitle: { en: subtitleEn, fr: subtitleFr },
    cta: { en: ctaEn, fr: ctaFr },
    link,
  };
};

const queryAllDatabaseRows = async (databaseId, notionToken, notionVersion) => {
  const rows = [];
  let hasMore = true;
  let startCursor;

  while (hasMore) {
    const notionResponse = await fetch(`https://api.notion.com/v1/databases/${databaseId}/query`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${notionToken}`,
        'Notion-Version': notionVersion,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        page_size: 100,
        ...(startCursor ? { start_cursor: startCursor } : {}),
      }),
    });

    if (!notionResponse.ok) {
      const notionError = await notionResponse.text();
      throw new Error(`Notion query failed: ${notionError}`);
    }

    const payload = await notionResponse.json();
    rows.push(...(payload.results || []));
    hasMore = Boolean(payload.has_more);
    startCursor = payload.next_cursor || undefined;
  }

  return rows;
};

const jsonResponse = (payload, status, corsHeaders) => {
  return new Response(JSON.stringify(payload), { status, headers: corsHeaders });
};

const handleCarouselContent = async ({ env, notionToken, notionVersion, corsHeaders }) => {
  const carouselDatabaseId = env.NOTION_CAROUSEL_DB_ID || env.NOTION_CAROUSEL_DATABASE_ID;

  if (!carouselDatabaseId) {
    return jsonResponse({ error: 'Missing NOTION_CAROUSEL_DB_ID in environment.' }, 503, corsHeaders);
  }

  const rows = await queryAllDatabaseRows(carouselDatabaseId, notionToken, notionVersion);
  const slides = rows
    .map(readCarouselEntry)
    .filter((entry) => entry.slideKey && entry.imageUrl);

  return jsonResponse(
    {
      route: 'carousel-content',
      success: true,
      slides,
    },
    200,
    corsHeaders
  );
};

const handleCreateLead = async ({ payload, notionDatabaseId, notionToken, notionVersion, corsHeaders }) => {
  const {
    name = '',
    email = '',
    phone = '',
    subject = '',
    message = '',
    lang = 'en',
  } = payload;

  if (!notionDatabaseId) {
    return jsonResponse({ error: 'NOTION_DATABASE_ID is required for creating leads.' }, 503, corsHeaders);
  }

  const createBody = {
    parent: { database_id: notionDatabaseId },
    properties: {
      Name: { title: [{ text: { content: String(name).slice(0, 200) } }] },
      Email: { email: String(email).slice(0, 200) },
      Phone: {
        rich_text: [
          {
            text: {
              content: String(phone || 'Not provided').slice(0, 200),
            },
          },
        ],
      },
      Subject: {
        rich_text: [
          {
            text: { content: String(subject).slice(0, 200) },
          },
        ],
      },
      Message: {
        rich_text: [
          {
            text: { content: String(message).slice(0, 1900) },
          },
        ],
      },
      Language: {
        rich_text: [
          {
            text: { content: String(lang).slice(0, 10) },
          },
        ],
      },
      Status: { select: { name: 'New' } },
      Source: {
        rich_text: [
          {
            text: { content: 'Website Form' },
          },
        ],
      },
      'Submitted At': {
        date: { start: new Date().toISOString() },
      },
    },
  };

  const notionResponse = await fetch('https://api.notion.com/v1/pages', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${notionToken}`,
      'Notion-Version': notionVersion,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(createBody),
  });

  if (!notionResponse.ok) {
    const notionError = await notionResponse.text();
    return jsonResponse(
      {
        route: 'create-lead',
        error: 'Notion API error',
        details: notionError,
      },
      502,
      corsHeaders
    );
  }

  return jsonResponse({ route: 'create-lead', success: true }, 200, corsHeaders);
};

const handleUpdateContent = async ({ payload, notionToken, notionVersion, corsHeaders }) => {
  const { targetPage = '', blocks } = payload;

  if (!targetPage || !blocks || !Array.isArray(blocks)) {
    return jsonResponse(
      {
        error: 'Invalid payload. Ensure targetPage and blocks are provided.',
      },
      400,
      corsHeaders
    );
  }

  const notionResponse = await fetch(`https://api.notion.com/v1/blocks/${targetPage}/children`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${notionToken}`,
      'Notion-Version': notionVersion,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ children: blocks }),
  });

  if (!notionResponse.ok) {
    const notionError = await notionResponse.text();
    return jsonResponse(
      {
        route: 'update-content',
        error: 'Notion API error',
        details: notionError,
      },
      502,
      corsHeaders
    );
  }

  return jsonResponse({ route: 'update-content', success: true }, 200, corsHeaders);
};

const handlePostRoute = async ({ route, payload, notionDatabaseId, notionToken, notionVersion, corsHeaders }) => {
  switch (route) {
    case 'create-lead':
      return handleCreateLead({ payload, notionDatabaseId, notionToken, notionVersion, corsHeaders });
    case 'update-content':
      return handleUpdateContent({ payload, notionToken, notionVersion, corsHeaders });
    default:
      return jsonResponse(
        {
          error: 'Route not found. Use /create-lead, /update-content, or /carousel-content.',
        },
        404,
        corsHeaders
      );
  }
};

export default {
  async fetch(request, env) {
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Content-Type': 'application/json',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    try {
      const url = new URL(request.url);
      const route = url.pathname.replace(/^\/+/, '');

      const notionVersion = env.NOTION_VERSION || '2022-06-28';
      const notionToken = env.NOTION_API_KEY || env.NOTION_TOKEN;
      const notionDatabaseId = env.NOTION_DATABASE_ID;

      if (route === 'carousel-content' && request.method === 'GET') {
        if (!notionToken) {
          return jsonResponse({ error: 'Missing NOTION_API_KEY in environment.' }, 503, corsHeaders);
        }

        return handleCarouselContent({ env, notionToken, notionVersion, corsHeaders });
      }

      if (request.method !== 'POST') {
        return jsonResponse({ error: 'Method not allowed' }, 405, corsHeaders);
      }

      const payload = await request.json();

      if (!notionToken) {
        return jsonResponse({ error: 'Missing NOTION_API_KEY in environment.' }, 503, corsHeaders);
      }

      return handlePostRoute({ route, payload, notionDatabaseId, notionToken, notionVersion, corsHeaders });
    } catch (error) {
      return new Response(
        JSON.stringify({ route: 'catch', error: 'Internal error', details: String(error) }),
        { status: 500, headers: corsHeaders }
      );
    }
  },
};