# Harden Contact Submission Flow (Execution Order)

This plan exists as a repo artifact so a reviewer (human or LLM) can verify the work without chat history.

## Goals
- One contact payload contract across frontend, Vite dev middleware, and the Cloudflare Worker.
- Backend rejects invalid submissions before they reach Notion.
- No silent production fallback to FormSubmit.
- Automated tests verify request shape and Worker behavior.
- Docs clearly describe required env vars + Notion schema.

## Canonical contract
- Endpoint (dev/test): `POST /api/contact` (Vite middleware)
- Endpoint (prod): `POST <VITE_CONTACT_API_URL>/create-lead` (Cloudflare Worker)
- JSON body (canonical fields):
  - `name` (required)
  - `email` (required)
  - `phone` (optional, empty string allowed)
  - `subject` (required)
  - `message` (required)
  - `lang` (`"en" | "fr"`)

Validation rules are defined in `utils/validation.ts` and must be enforced by:
- `components/ContactForm.tsx`
- `vite.config.ts` middleware
- `cloudflare-worker/worker.js`

## Execution order
1. Normalize and validate the contact payload contract.
   - Define shared normalization/limits.
   - Ensure frontend sends `phone: ""` when missing (not placeholder text).
2. Harden the Cloudflare Worker `/create-lead` route.
   - Validate payload and return `400` with details for malformed input.
   - Return `503` when Notion config is missing.
   - Log failures via `cloudflare-worker/logger.js`.
3. Remove FormSubmit fallback from production.
   - CI must fail if it cannot resolve `VITE_CONTACT_API_URL`.
   - Production app must not silently default to `/api/contact`.
4. Expand automated tests.
   - ContactForm test asserts exact JSON request body.
   - Worker tests validate invalid payload rejection + Notion call mapping.
5. Update docs.
   - Document required env vars and Notion schema.
   - Document “production requires Worker/API URL” behavior.

## Verification checklist
- `npm test -- --run`
- `npm run build`
- Deployed Worker rejects bad payloads (400) and writes valid payloads to Notion.
- GitHub Actions fails without `VITE_CONTACT_API_URL` (or without worker deploy secrets).
