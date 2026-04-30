import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { Client } from '@notionhq/client';
import type { IncomingMessage } from 'node:http';
import { normalizeContactPayload, validateContactPayload } from './utils/validation';

const readJsonBody = async <T>(req: IncomingMessage): Promise<T> => {
  const chunks: Uint8Array[] = [];

  for await (const chunk of req) {
    chunks.push(chunk as Uint8Array);
  }

  const rawBody = Buffer.concat(chunks).toString('utf8');
  return JSON.parse(rawBody) as T;
};

type NotionEnv = {
  notionToken?: string;
  notionDatabaseId?: string;
  notionPageId?: string;
};

const notionLeadApiPlugin = (env: NotionEnv) => ({
  name: 'notion-lead-api',
  configureServer(server: any) {
    server.middlewares.use('/api/contact', async (req: any, res: any, next: any) => {
      if (req.method !== 'POST') {
        return next();
      }

      try {
        const notionToken = env.notionToken;
        const notionDatabaseId = env.notionDatabaseId;
        const notionPageId = env.notionPageId;

        if (!notionToken || (!notionDatabaseId && !notionPageId)) {
          res.statusCode = 503;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({
            error: 'Missing NOTION_API_KEY (or NOTION_TOKEN) and NOTION_DATABASE_ID or NOTION_PAGE_ID on the server.'
          }));
          return;
        }

        const rawPayload = await readJsonBody<unknown>(req);
        const payload = normalizeContactPayload(rawPayload);
        const validationError = validateContactPayload(payload);
        const submittedAtIso = new Date().toISOString();

        if (validationError) {
          res.statusCode = 400;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Invalid request payload.', details: validationError }));
          return;
        }

        const { name, email, phone, subject, message, lang } = payload;

        const notion = new Client({ auth: notionToken });

        if (notionDatabaseId) {
          await notion.pages.create({
            parent: { database_id: notionDatabaseId },
            properties: {
              Name: {
                title: [{ text: { content: name.slice(0, 200) } }],
              },
              Email: {
                email: email.slice(0, 200),
              },
              Phone: {
                rich_text: [{ text: { content: (phone || 'Not provided').slice(0, 200) } }],
              },
              Subject: {
                rich_text: [{ text: { content: subject.slice(0, 200) } }],
              },
              Message: {
                rich_text: [{ text: { content: message.slice(0, 1900) } }],
              },
              Language: {
                rich_text: [{ text: { content: lang.slice(0, 10) } }],
              },
              Status: {
                select: { name: 'New' },
              },
              Source: {
                rich_text: [{ text: { content: 'Website Form' } }],
              },
              'Submitted At': {
                date: { start: submittedAtIso },
              },
            } as any,
          });
        } else if (notionPageId) {
          await notion.pages.create({
            parent: { page_id: notionPageId },
            properties: {
              title: {
                title: [{ text: { content: `Lead: ${name.slice(0, 80)}` } }],
              },
            },
            children: [
              { object: 'block', type: 'paragraph', paragraph: { rich_text: [{ type: 'text', text: { content: `Email: ${email}` } }] } },
              { object: 'block', type: 'paragraph', paragraph: { rich_text: [{ type: 'text', text: { content: `Phone: ${phone || 'Not provided'}` } }] } },
              { object: 'block', type: 'paragraph', paragraph: { rich_text: [{ type: 'text', text: { content: `Subject: ${subject}` } }] } },
              { object: 'block', type: 'paragraph', paragraph: { rich_text: [{ type: 'text', text: { content: `Language: ${lang}` } }] } },
              { object: 'block', type: 'paragraph', paragraph: { rich_text: [{ type: 'text', text: { content: `Message: ${message.slice(0, 1900)}` } }] } },
            ] as any,
          });
        }

        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ success: true }));
      } catch (error) {
        console.error('Notion submission failed:', error);
        res.statusCode = 502;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ error: 'Failed to save contact to Notion.' }));
      }
    });
  },
  configurePreviewServer(server: any) {
    server.middlewares.use('/api/contact', async (req: any, res: any, next: any) => {
      if (req.method !== 'POST') {
        return next();
      }

      try {
        const notionToken = env.notionToken;
        const notionDatabaseId = env.notionDatabaseId;
        const notionPageId = env.notionPageId;

        if (!notionToken || (!notionDatabaseId && !notionPageId)) {
          res.statusCode = 503;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({
            error: 'Missing NOTION_API_KEY (or NOTION_TOKEN) and NOTION_DATABASE_ID or NOTION_PAGE_ID on the server.'
          }));
          return;
        }

        const rawPayload = await readJsonBody<unknown>(req);
        const payload = normalizeContactPayload(rawPayload);
        const validationError = validateContactPayload(payload);
        const submittedAtIso = new Date().toISOString();

        if (validationError) {
          res.statusCode = 400;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Invalid request payload.', details: validationError }));
          return;
        }

        const { name, email, phone, subject, message, lang } = payload;

        const notion = new Client({ auth: notionToken });

        if (notionDatabaseId) {
          await notion.pages.create({
            parent: { database_id: notionDatabaseId },
            properties: {
              Name: {
                title: [{ text: { content: name.slice(0, 200) } }],
              },
              Email: {
                email: email.slice(0, 200),
              },
              Phone: {
                rich_text: [{ text: { content: (phone || 'Not provided').slice(0, 200) } }],
              },
              Subject: {
                rich_text: [{ text: { content: subject.slice(0, 200) } }],
              },
              Message: {
                rich_text: [{ text: { content: message.slice(0, 1900) } }],
              },
              Language: {
                rich_text: [{ text: { content: lang.slice(0, 10) } }],
              },
              Status: {
                select: { name: 'New' },
              },
              Source: {
                rich_text: [{ text: { content: 'Website Form' } }],
              },
              'Submitted At': {
                date: { start: submittedAtIso },
              },
            } as any,
          });
        } else if (notionPageId) {
          await notion.pages.create({
            parent: { page_id: notionPageId },
            properties: {
              title: {
                title: [{ text: { content: `Lead: ${name.slice(0, 80)}` } }],
              },
            },
            children: [
              { object: 'block', type: 'paragraph', paragraph: { rich_text: [{ type: 'text', text: { content: `Email: ${email}` } }] } },
              { object: 'block', type: 'paragraph', paragraph: { rich_text: [{ type: 'text', text: { content: `Phone: ${phone || 'Not provided'}` } }] } },
              { object: 'block', type: 'paragraph', paragraph: { rich_text: [{ type: 'text', text: { content: `Subject: ${subject}` } }] } },
              { object: 'block', type: 'paragraph', paragraph: { rich_text: [{ type: 'text', text: { content: `Language: ${lang}` } }] } },
              { object: 'block', type: 'paragraph', paragraph: { rich_text: [{ type: 'text', text: { content: `Message: ${message.slice(0, 1900)}` } }] } },
            ] as any,
          });
        }

        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ success: true }));
      } catch (error) {
        console.error('Notion submission failed:', error);
        res.statusCode = 502;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ error: 'Failed to save contact to Notion.' }));
      }
    });
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const rawEnv = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [
      react(),
      notionLeadApiPlugin({
        notionToken: rawEnv.NOTION_API_KEY || rawEnv.NOTION_TOKEN,
        notionDatabaseId: rawEnv.NOTION_DATABASE_ID,
        notionPageId: rawEnv.NOTION_PAGE_ID,
      }),
    ],
    // Base is '/' for custom domain (aalamine.com)
    // If using GitHub Project Pages, change back to: base: '/alaminePage/'
    base: '/',
    build: {
      outDir: 'dist',
    },
  };
});