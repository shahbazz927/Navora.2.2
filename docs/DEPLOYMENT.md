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

### Canonical host redirects

The canonical public origin is `https://www.navoraedu.com`. Cloudflare `_redirects` rules match paths, not hostnames, so apex-to-www and HTTP-to-HTTPS redirects must be configured in the Cloudflare dashboard. Do not add host-level rules to `public/_redirects`.

1. Confirm `www.navoraedu.com` is attached to the Worker and serves the app over HTTPS.
2. Open **Cloudflare Dashboard → navoraedu.com → Rules → Redirect Rules**.
3. Create an apex-to-www rule with **When incoming requests match**: `Hostname equals navoraedu.com`.
4. Set **Then redirect to**: `https://www.navoraedu.com` with **Preserve query string** enabled and status **301**.
5. Handle HTTP-to-HTTPS for `www.navoraedu.com` with **Always Use HTTPS** or an equivalent Redirect Rule. The apex rule already sends HTTP apex requests to HTTPS `www`.
6. Do not match or redirect `app.navoraedu.com`. Leave its DNS and Worker configuration unchanged, and validate it separately before making any host-level change there.
7. Enable HSTS only after HTTPS is verified on `www` and all required subdomains. Avoid `includeSubDomains` until every subdomain is confirmed HTTPS-only.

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
