# Build progress

Last updated after the guest-mode core build and documentation pass.

## Done

- [x] Product truth in `PRODUCT.md`.
- [x] Question-bank generator and validation report.
- [x] Typed domain model.
- [x] Design tokens, Tailwind theme, and base styles.
- [x] Assessment engine with five stages.
- [x] Deterministic recommendation engine.
- [x] Six-month roadmap generator.
- [x] Stream guidance for 11th and 12th.
- [x] Parent guidance.
- [x] Guest context with localStorage history and saved roles.
- [x] App shell, header, footer, and routing.
- [x] Home, assessment, results, roadmap, saved, mentor, and not-found pages.
- [x] Career library, role detail pages, and source-field comparison.
- [x] Supabase core migration with RLS.
- [x] `ai-mentor` edge function with server-side Gemini and rate limiting.
- [x] Pure engine checks (`npm run check:engines`).
- [x] Architecture, schema, security, deployment, testing, and design docs.
- [x] `vercel.json` SPA rewrite for deep links.

## Next

- [ ] Auth screens (email magic link) and session-aware context.
- [ ] Sync assessments and saved careers to Supabase for signed-in users.
- [ ] Jobs module backed by the source library.
- [ ] Colleges, scholarships, and exams modules with verified datasets and source links.
- [ ] Global study module.
- [ ] Admin, content manager, and analyst surfaces with role checks.
- [ ] AI mentor conversation persistence.
- [ ] Vitest coverage for engines and React components.
- [ ] Playwright or equivalent end-to-end checks.
- [ ] Deployment verification on Vercel.

## Verification status

| Check | Status |
| --- | --- |
| `node scripts/check-engines.mjs` | Passes. |
| `npm run questionbank` | Passes; validation status `pass_with_source_gaps`. |
| `npm run typecheck` | Not run: registry unreachable in the authoring environment. |
| `npm run build` | Not run: registry unreachable. |
| `npm run test` | Not run: Vitest not installed. |
| Browser smoke test | Not run: Vite not installed. |

## Known gaps

- One Law role is missing from the source and is not invented.
- Job records have no interest tags, so interest matching is a documented proxy.
- The configured maximum score is 100 while the weights sum to 90.
- 11th/12th guidance is a transparent shortlist, not a full degree-fit engine.
- Parent guidance is general and should not be treated as counselling.
- No payment flow exists, and no premium access is granted from the frontend.
