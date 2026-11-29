# Deployment

## Frontend

The app is a Vite SPA. Vercel settings:

| Setting | Value |
| --- | --- |
| Framework preset | Vite |
| Build command | `npm run build` |
| Output directory | `dist` |
| Install command | `npm install` |

`vercel.json` rewrites every route to `index.html` so BrowserRouter deep links work.

Add these environment variables in the Vercel project:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Do not add `GEMINI_API_KEY` to Vercel. It belongs to Supabase.

## Supabase

1. Create a new project.
2. Apply `supabase/migrations/0001_core.sql`.
3. Deploy the function:
   ```bash
   supabase functions deploy ai-mentor
   ```
4. Set the secret:
   ```bash
   supabase secrets set GEMINI_API_KEY=...
   ```
5. Optionally set `GEMINI_MODEL`.
6. Confirm the function responds to `OPTIONS` and rejects `GET`.

## Pre-deploy checklist

- [ ] `npm install` succeeds.
- [ ] `npm run typecheck` passes.
- [ ] `npm run build` passes.
- [ ] `npm run check:engines` passes.
- [ ] Guest assessment, results, roadmap, saved roles, and mentor setup state work in a browser.
- [ ] Supabase migration applied.
- [ ] Edge function deployed with the secret set.
- [ ] No `.env.local` or key is committed.
- [ ] Deep links such as `/results` return the app, not a 404.
