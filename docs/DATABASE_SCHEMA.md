# Database schema

The migration is `supabase/migrations/0001_core.sql`. It covers the guest-mode core and the first
signed-in surfaces. Content modules will add their own tables later.

## Tables

### `profiles`

| Column | Type | Notes |
| --- | --- | --- |
| `id` | uuid | Primary key, references `auth.users`. |
| `email` | text | Copied at signup. |
| `full_name` | text | From metadata or the email prefix. |
| `role` | `app_role` | Defaults to `student`. |
| `stage` | text | Optional onboarding stage. |
| `created_at`, `updated_at` | timestamptz | `updated_at` is maintained by a trigger. |

### `assessments`

| Column | Type | Notes |
| --- | --- | --- |
| `id` | uuid | Default `gen_random_uuid()`. |
| `user_id` | uuid | Nullable for guest records. |
| `guest_id` | text | Nullable for signed-in records. |
| `kind` | text | `degree`, `stream`, or `parent`. |
| `stage` | text | Assessment stage. |
| `version` | integer | Engine result version. |
| `profile` | jsonb | Derived `AssessmentProfile`. |
| `result` | jsonb | Recommendations, roadmap, or guidance. |
| `created_at` | timestamptz | Default now. |

A check constraint requires at least one of `user_id` or `guest_id`.

### `saved_careers`

Composite key `(user_id, job_id)` with the role label and timestamp. This is the signed-in equivalent
of the guest saved list.

### `ai_usage`

Append-only usage records for the mentor rate limit. `user_id` is set for signed-in users;
`guest_key` is a short SHA-256 prefix derived from the forwarded IP. There are no client policies;
only the service role can read or write this table.

## Functions and triggers

| Object | Purpose |
| --- | --- |
| `touch_updated_at` | Updates `profiles.updated_at`. |
| `prevent_role_change` | Blocks role changes unless the request uses the service role. |
| `handle_new_user` | Creates a profile after `auth.users` insert. |
| `has_role(app_role[])` | Security-definer role check used by staff policies. |

## Row-level security

| Table | Policy |
| --- | --- |
| `profiles` | Users read, insert, and update their own row. Staff roles read all. Role changes are blocked by trigger. |
| `assessments` | Owners read, insert, and delete their own rows. Super admins, admins, and analysts read all. |
| `saved_careers` | Owners read and write their own rows. |
| `ai_usage` | No client policies. Service role only. |

## Result payloads

`result` stores the same shape the UI uses:

- degree: `AssessmentResult` with `profile`, `recommendations`, and `roadmap`;
- stream: `StreamAssessmentResult` with `profile` and `guidance`;
- parent: `ParentAssessmentResult` with `profile` and `guidance`.

Storing the full payload keeps history reproducible when the engine version changes. `version` is
the compatibility key.

## Future tables

Planned when their modules are built:

- `colleges`, `college_programs`, `scholarships`, `exams`, `resources`;
- `career_jobs` if the job library moves from JSON to Postgres;
- `mentor_conversations`, `mentor_messages`;
- `audit_log`, `content_versions`.
