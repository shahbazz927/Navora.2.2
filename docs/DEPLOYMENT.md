# Deployment

## Frontend

The app is a Vite SPA deployed as Cloudflare Workers static assets via `wrangler.jsonc`.

| Setting | Value |
| --- | --- |
| Build command | `npm run build` (or `bun run build`) |
| Deploy command | `npx wrangler deploy` |
| Assets directory | `dist` |
| Install command | `bun install --frozen-lockfile` |

`wrangler.jsonc` configures `not_found_handling: "single-page-application"` so BrowserRouter deep links work. The canonical public domain is `https://www.navoraedu.com`.

### 301 redirect from the old domain

Cloudflare `_redirects` rules match paths, not hostnames, so the `app.navoraedu.com` → `www.navoraedu.com` redirect must be configured in the Cloudflare dashboard:

1. Open **Cloudflare Dashboard → navoraedu.com → Rules → Redirect Rules**.
2. Create a rule with **When incoming requests match**: `Hostname equals app.navoraedu.com`.
3. Set **Then redirect to**: `https://www.navoraedu.com` with **Preserve query string** enabled and status **301**.
4. Ensure the `app` DNS record is proxied so the redirect rule can run, and confirm the `www` record serves the Worker.
5. Keep the custom domain `www.navoraedu.com` as the primary/Worker route; do not add a rule that redirects `www` back to `app`.

Do not add duplicate domain-level rules in `_redirects`; they will not work for hostname matching.

Add these public build environment variables in Cloudflare:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY` (or `VITE_SUPABASE_PUBLISHABLE_KEY`)

Do not add `GEMINI_API_KEY` or `SUPABASE_SERVICE_ROLE_KEY` to Cloudflare build variables. Those belong strictly in Supabase function secrets.

## Supabase

1. Link your Supabase project: `supabase link --project-ref <your-project-ref>`.
2. Apply migrations (`0001` through `0007`) before deploying frontend changes:
   ```bash
   supabase db push
   ```
3. Set function secrets:
   ```bash
   supabase secrets set GEMINI_API_KEY=... ALLOWED_ORIGIN=https://www.navoraedu.com
   ```
4. Optionally set `GEMINI_MODEL` (defaults to `gemini-2.5-flash`).
5. Deploy the function:
   ```bash
   supabase functions deploy ai-mentor
   ```
6. Confirm the function responds to `OPTIONS` and rejects `GET`.

## Pre-deploy checklist

- [ ] `bun install --frozen-lockfile` succeeds.
- [ ] `bun run typecheck` passes.
- [ ] `bun run test` passes.
- [ ] `npm run check:engines` passes.
- [ ] `bun run build` passes and `grep -r "service_role" dist` outputs nothing.
- [ ] Migrations `0001`–`0007` applied.
- [ ] Edge function deployed with `GEMINI_API_KEY` and `ALLOWED_ORIGIN` secrets set.
- [ ] No `.env.local` or secret key is committed.
- [ ] Deep links such as `/results` return the app, and `/robots.txt` + `/sitemap.xml` load.
