import logger from './logger.js';

const getPlainText = (richText = []) => {
  return richText.map((segment) => segment?.plain_text || '').join('').trim();
};

const CONTACT_LIMITS = {
  nameMax: 200,
  emailMax: 200,
  phoneMax: 50,
  subjectMax: 200,
  messageMax: 1900,
  langMax: 10,
};

const isRecord = (value) => Boolean(value) && typeof value === 'object' && !Array.isArray(value);

const normalizeString = (value, maxLength) => String(value ?? '').trim().slice(0, maxLength);

const normalizeContactPayload = (raw) => {
  const record = isRecord(raw) ? raw : {};
  const rawLang = normalizeString(record.lang, CONTACT_LIMITS.langMax).toLowerCase();
  const lang = rawLang === 'fr' ? 'fr' : 'en';

  return {
    name: normalizeString(record.name, CONTACT_LIMITS.nameMax),
    email: normalizeString(record.email, CONTACT_LIMITS.emailMax).toLowerCase(),
    phone: normalizeString(record.phone, CONTACT_LIMITS.phoneMax),
    subject: normalizeString(record.subject, CONTACT_LIMITS.subjectMax),
    message: normalizeString(record.message, CONTACT_LIMITS.messageMax),
    lang,
  };
};

const validateEmail = (email) => {
  const normalized = String(email).trim().toLowerCase();
  const atIndex = normalized.indexOf('@');

  if (atIndex <= 0 || atIndex !== normalized.lastIndexOf('@')) {
    return false;
  }

  const localPart = normalized.slice(0, atIndex);
  const domainPart = normalized.slice(atIndex + 1);

  return (
    localPart.length > 0 &&
    domainPart.length >= 3 &&
    !normalized.includes(' ') &&
    domainPart.includes('.') &&
    !domainPart.startsWith('.') &&
    !domainPart.endsWith('.')
  );
};

const validatePhone = (phone) => {
  const trimmed = String(phone).trim();

  if (!trimmed) {
    return true;
  }

  const digitsOnly = [...trimmed].filter((character) => character >= '0' && character <= '9').join('');

  if (digitsOnly.length < 7 || digitsOnly.length > 15) {
    return false;
  }

  return [...trimmed].every((character) => {
    return (character >= '0' && character <= '9') || ['+', '-', ' ', '(', ')', '.'].includes(character);
  });
};

const validateName = (name) => String(name).trim().length >= 2;

const validateMessage = (message) => String(message).trim().length >= 10;

const validateContactPayload = (payload) => {
  if (!validateName(payload.name)) return 'Invalid name.';
  if (!validateEmail(payload.email)) return 'Invalid email.';
  if (!String(payload.subject || '').trim()) return 'Subject is required.';
  if (!validateMessage(payload.message)) return 'Invalid message.';
  if (!validatePhone(payload.phone)) return 'Invalid phone.';
  if (payload.lang !== 'en' && payload.lang !== 'fr') return 'Invalid language.';
  return null;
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
  const normalizedPayload = normalizeContactPayload(payload);
  const validationError = validateContactPayload(normalizedPayload);
  const { name, email, phone, subject, message, lang } = normalizedPayload;

  if (!notionDatabaseId) {
    return jsonResponse({ error: 'NOTION_DATABASE_ID is required for creating leads.' }, 503, corsHeaders);
  }

  if (validationError) {
    logger.log('Rejected invalid lead payload', {
      route: 'create-lead',
      reason: validationError,
    });
    return jsonResponse({ error: 'Invalid request payload.', details: validationError }, 400, corsHeaders);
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
    logger.error('Notion lead creation failed', { route: 'create-lead', status: notionResponse.status });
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

  logger.log('Lead created successfully', { route: 'create-lead' });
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

      let payload;
      try {
        payload = await request.json();
      } catch (error) {
        logger.log('Invalid JSON payload', { route, method: request.method });
        return jsonResponse({ error: 'Invalid JSON payload.' }, 400, corsHeaders);
      }

      if (!notionToken) {
        return jsonResponse({ error: 'Missing NOTION_API_KEY in environment.' }, 503, corsHeaders);
      }

      return handlePostRoute({ route, payload, notionDatabaseId, notionToken, notionVersion, corsHeaders });
    } catch (error) {
      logger.error(error, { route: 'catch' });
      return new Response(
        JSON.stringify({ route: 'catch', error: 'Internal error', details: String(error) }),
        { status: 500, headers: corsHeaders }
      );
    }
  },
};