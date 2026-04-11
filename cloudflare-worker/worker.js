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
      return new Response(
        JSON.stringify({ error: 'Method not allowed' }),
        {
          status: 405,
          headers: corsHeaders,
        }
      );
    }

    try {
      const url = new URL(request.url);
      const payload = await request.json();
      const route = url.pathname.replace('/', ''); // e.g., "update-content" or "create-lead"

      const notionVersion = env.NOTION_VERSION || '2022-06-28';
      const notionToken = env.NOTION_API_KEY || env.NOTION_TOKEN;
      const notionDatabaseId = env.NOTION_DATABASE_ID;
      const notionPageId = env.NOTION_PAGE_ID;

      if (!notionToken) {
        return new Response(
          JSON.stringify({ error: 'Missing NOTION_API_KEY in environment.' }),
          { status: 503, headers: corsHeaders }
        );
      }

      switch (route) {
        case 'create-lead': {
          const {
            name = '',
            email = '',
            phone = '',
            subject = '',
            message = '',
            lang = 'en',
          } = payload;

          if (!notionDatabaseId) {
            return new Response(
              JSON.stringify({
                error: 'NOTION_DATABASE_ID is required for creating leads.',
              }),
              { status: 503, headers: corsHeaders }
            );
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
            return new Response(
              JSON.stringify({
                route: 'create-lead',
                error: 'Notion API error',
                details: notionError,
              }),
              { status: 502, headers: corsHeaders }
            );
          }

          return new Response(JSON.stringify({ route: 'create-lead', success: true }), {
            status: 200,
            headers: corsHeaders,
          });
        }

        case 'update-content': {
          const { targetPage = '', blocks } = payload;

          if (!targetPage || !blocks || !Array.isArray(blocks)) {
            return new Response(
              JSON.stringify({
                error:
                  'Invalid payload. Ensure targetPage and blocks are provided.',
              }),
              { status: 400, headers: corsHeaders }
            );
          }

          const updateBody = {
            children: blocks,
          };

          const notionResponse = await fetch(
            `https://api.notion.com/v1/blocks/${targetPage}/children`,
            {
              method: 'PATCH',
              headers: {
                Authorization: `Bearer ${notionToken}`,
                'Notion-Version': notionVersion,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify(updateBody),
            }
          );

          if (!notionResponse.ok) {
            const notionError = await notionResponse.text();
            return new Response(
              JSON.stringify({
                route: 'update-content',
                error: 'Notion API error',
                details: notionError,
              }),
              { status: 502, headers: corsHeaders }
            );
          }

          return new Response(
            JSON.stringify({ route: 'update-content', success: true }),
            { status: 200, headers: corsHeaders }
          );
        }

        default:
          return new Response(
            JSON.stringify({
              error: 'Route not found. Use /create-lead or /update-content.',
            }),
            { status: 404, headers: corsHeaders }
          );
      }
    } catch (error) {
      return new Response(
        JSON.stringify({ route: 'catch', error: 'Internal error', details: String(error) }),
        { status: 500, headers: corsHeaders }
      );
    }
  },
};