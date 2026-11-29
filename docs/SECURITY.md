# Security

## Secrets

| Secret | Location |
| --- | --- |
| `VITE_SUPABASE_URL` | Browser-safe project URL. |
| `VITE_SUPABASE_ANON_KEY` | Browser-safe anon key, protected by RLS. |
| `GEMINI_API_KEY` | Supabase function secret only. Never a Vite variable. |
| `SUPABASE_SERVICE_ROLE_KEY` | Provided to the edge function by Supabase. Never in the browser. |

The repository contains `.env.example` only. `.env.local` and `.env` are ignored.

## Row-level security

RLS is enabled on every core table. Users can read and write their own assessments and saved
careers. Staff reads are limited by the `has_role` helper. `ai_usage` has no client policy and is
service-role only.

## Role escalation

A user can update their own profile, but a trigger rejects role changes unless the request is made
with the service role. Admin role management must therefore go through a trusted server path or the
Supabase dashboard. This is deliberate: a frontend role toggle is not a security boundary.

## AI mentor

- The browser calls the Supabase function, not Gemini directly.
- The function rejects non-POST requests and invalid JSON.
- Messages are capped at 12 turns and 4,000 characters each.
- The system prompt forbids invented salaries, colleges, exams, scholarships, deadlines,
  eligibility rules, and URLs, and forbids guarantees.
- Output is capped at 600 tokens.
- Signed-in users are limited to 30 mentor calls per 24 hours.
- Guests are limited by a short SHA-256 prefix derived from the forwarded IP. The raw IP is not
  stored. If no IP is available, the guest limit is skipped rather than applying a global limit.
- The function returns generic upstream errors; it does not leak provider responses.

## Guest data

Guest results and saved roles live in `localStorage`. They are not sent to Supabase. Clearing site
data removes them. Guest assessments in the database require a `guest_id`, but the current client
does not create them.

## Input handling

- Assessment answers are strings or string arrays and are rendered as text.
- The AI function validates message shape and length before calling Gemini.
- No file uploads or rich HTML input exist yet.

## Not implemented

- Auth screens and session refresh UI.
- Admin and content-manager surfaces.
- Audit logging.
- Payment webhooks.
- Email delivery.

## Reporting

Do not open a public issue for a vulnerability. Contact the project owner privately with steps to
reproduce.
