# Architecture

## Shape

NAVORA is a client-rendered React application with a small server-side AI function.

```
Browser
  React pages + context
      |
      | pure functions
      v
  assessment engine -> recommendation engine -> roadmap
      |
      | JSON source of truth
      v
  src/data/questionBank.json

Signed-in or mentor requests
      |
      v
  Supabase (auth, Postgres, RLS)
      |
      v
  ai-mentor edge function -> Gemini
```

## Layers

| Layer | Responsibility |
| --- | --- |
| `src/pages` | Route-level screens and user flows. |
| `src/components` | Shared UI, header, footer, layout. |
| `src/context` | Guest session, result history, saved roles. |
| `src/services` | Pure assessment, recommendation, roadmap, and AI client logic. |
| `src/lib` | Text matching, formatting, Supabase client. |
| `src/data` | Generated question bank and validation report. |
| `supabase` | Migration and edge function. |

## Data flow

1. The assessment page collects a stage, context, and answers.
2. `runAssessment` derives a profile, then either:
   - scores jobs for a degree flow;
   - builds stream guidance; or
   - builds parent guidance.
3. The outcome is stored in guest context and shown on the results page.
4. A degree outcome also produces a roadmap.
5. The mentor page sends the latest degree context to the edge function. The function calls Gemini
   with a server-side key and returns text only.

## Decisions

- **JSON source of truth.** The job library and questions are generated and versioned in the repo.
  The UI does not depend on the old repository or the old Supabase project.
- **Pure engines.** Scoring and roadmap logic take the bank as an argument. They can be checked with
  Node without installing React or Vite.
- **Guest first.** The core works without credentials. Supabase is additive.
- **Server-side AI only.** The browser never sees a Gemini key.
- **Honest gaps.** Missing source rows and unavailable integrations are surfaced, not filled.

## Non-goals for the current build

- A full CMS.
- Payments.
- Scraping live college or exam data.
- Replacing a counsellor.
