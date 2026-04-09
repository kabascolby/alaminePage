export default {
  async fetch(request, env) {
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Content-Type': 'application/json',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'Method not allowed' }), {
        status: 405,
        headers: corsHeaders,
      });
    }

    try {
      const payload = await request.json();
      const {
        name = '',
        email = '',
        phone = '',
        subject = '',
        message = '',
        lang = 'en',
      } = payload;

      if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
        return new Response(JSON.stringify({ error: 'Invalid request payload.' }), {
          status: 400,
          headers: corsHeaders,
        });
      }

      const notionVersion = env.NOTION_VERSION || '2022-06-28';
      const notionToken = env.NOTION_API_KEY || env.NOTION_TOKEN;
      const notionDatabaseId = env.NOTION_DATABASE_ID;
      const notionPageId = env.NOTION_PAGE_ID;

      if (!notionToken || (!notionDatabaseId && !notionPageId)) {
        return new Response(
          JSON.stringify({
            error: 'Missing NOTION_API_KEY and NOTION_DATABASE_ID or NOTION_PAGE_ID in worker environment.',
          }),
          { status: 503, headers: corsHeaders }
        );
      }

      const createBody = notionDatabaseId
        ? {
            parent: { database_id: notionDatabaseId },
            properties: {
              Name: { title: [{ text: { content: String(name).slice(0, 200) } }] },
              Email: { email: String(email).slice(0, 200) },
              Phone: { rich_text: [{ text: { content: String(phone || 'Not provided').slice(0, 200) } }] },
              Subject: { rich_text: [{ text: { content: String(subject).slice(0, 200) } }] },
              Message: { rich_text: [{ text: { content: String(message).slice(0, 1900) } }] },
              Language: { rich_text: [{ text: { content: String(lang).slice(0, 10) } }] },
              Status: { select: { name: 'New' } },
              Source: { rich_text: [{ text: { content: 'Website Form' } }] },
              'Submitted At': { date: { start: new Date().toISOString() } },
            },
          }
        : {
            parent: { page_id: notionPageId },
            properties: {
              title: {
                title: [{ text: { content: `Lead: ${String(name).slice(0, 80)}` } }],
              },
            },
            children: [
              { object: 'block', type: 'paragraph', paragraph: { rich_text: [{ type: 'text', text: { content: `Email: ${email}` } }] } },
              { object: 'block', type: 'paragraph', paragraph: { rich_text: [{ type: 'text', text: { content: `Phone: ${phone || 'Not provided'}` } }] } },
              { object: 'block', type: 'paragraph', paragraph: { rich_text: [{ type: 'text', text: { content: `Subject: ${subject}` } }] } },
              { object: 'block', type: 'paragraph', paragraph: { rich_text: [{ type: 'text', text: { content: `Language: ${lang}` } }] } },
              { object: 'block', type: 'paragraph', paragraph: { rich_text: [{ type: 'text', text: { content: `Message: ${String(message).slice(0, 1900)}` } }] } },
            ],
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
        return new Response(JSON.stringify({ error: 'Notion API error', details: notionError }), {
          status: 502,
          headers: corsHeaders,
        });
      }

      return new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: corsHeaders,
      });
    } catch (error) {
      return new Response(JSON.stringify({ error: 'Internal error', details: String(error) }), {
        status: 500,
        headers: corsHeaders,
      });
    }
  },
};
