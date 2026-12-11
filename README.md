<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1SWietpKQiNiEyRSiwXiuP8pm1VarpJuz

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Create a `.env.local` file with your Notion credentials:

   ```env
   NOTION_API_KEY=your_notion_integration_secret
   # Option A (recommended): save leads in a Notion database
   NOTION_DATABASE_ID=your_database_id_without_dashes_or_with_dashes

   # Option B: save leads as child pages under a parent page
   NOTION_PAGE_ID=your_page_id_without_dashes_or_with_dashes
   ```

3. Share your Notion database with your integration.
4. If you use `NOTION_DATABASE_ID`, ensure your Notion database has these properties:
   - `Name` (Title)
   - `Email` (Email)
   - `Phone` (Text)
   - `Subject` (Text)
   - `Message` (Text)
   - `Language` (Text)
5. Run the app:
   `npm run dev`

## Notion As Database

The contact form submits to `VITE_CONTACT_API_URL` when provided, otherwise `/api/contact`.

In production builds, `VITE_CONTACT_API_URL` is required. The app will throw during initialization if it is missing, and the GitHub Actions workflow fails the build if no Worker/API URL can be resolved.

- The route runs server-side through Vite middleware.
- Your Notion API key is read from server environment variables, not shipped to the browser.
- Each successful submission creates a new row in your Notion database.

## GitHub Pages Production Setup

GitHub Pages is static hosting, so it cannot run the `/api/contact` middleware in production.

Use the included Cloudflare Worker as the production API:

1. Deploy worker from `cloudflare-worker/`:
   - `npm install -g wrangler`
   - `cd cloudflare-worker`
   - `wrangler login`
   - Set worker secrets:
     - `wrangler secret put NOTION_API_KEY`
     - `wrangler secret put NOTION_DATABASE_ID` (or `NOTION_PAGE_ID`)
   - `wrangler deploy`
2. Copy the worker URL, for example `https://alamine-notion-contact.your-subdomain.workers.dev`.
3. In GitHub repository settings, add secret:
   - `VITE_CONTACT_API_URL` = your worker URL
4. Push to `main` again. The GitHub Actions build injects this value into the frontend.

After deployment, the website form on GitHub Pages will submit directly to your Worker, and the Worker writes to Notion.

Production is configured for Notion-only mode (no FormSubmit fallback). If `VITE_CONTACT_API_URL` cannot be resolved in CI, the build will fail by design.

### Deploy Worker + Pages With One GitHub Actions Pipeline (Recommended)

This repository now uses one workflow: [deploy.yml](.github/workflows/deploy.yml).

Add these GitHub repository secrets:

- `VITE_CONTACT_API_URL` (your worker URL, used by the Pages build workflow)

Optional GitHub repository secrets (only needed if you want the workflow to deploy the Worker automatically):

- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

Set Notion secrets in Cloudflare Worker environment (dashboard) or once via wrangler:

- `NOTION_API_KEY`
- `NOTION_DATABASE_ID` (or `NOTION_PAGE_ID`)

How both workflows work together:

- `build` job deploys Worker only when Cloudflare secrets are present, then builds Pages and injects `VITE_CONTACT_API_URL`.
- `deploy` job publishes to GitHub Pages.

### Verify Live Contact To Notion

After deploy completes:

1. Open the website contact section: `https://aalamine.com/#contact`
2. Submit a test message.
3. Confirm a new row/page appears in your configured Notion destination.

If no record appears, check in order:

1. Cloudflare Worker secrets include `NOTION_API_KEY` and either `NOTION_DATABASE_ID` or `NOTION_PAGE_ID`.
2. Notion destination is shared with the integration tied to `NOTION_API_KEY`.
3. GitHub secret `VITE_CONTACT_API_URL` points to your deployed Worker URL.
