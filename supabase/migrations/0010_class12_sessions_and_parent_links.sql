-- Migration 0010: Versioned Class 12 assessments, cross-device draft sessions, and consent-based parent-student links

-- 1. Preserve existing assessments while tracking question bank schema version
alter table public.assessments
  add column if not exists question_bank_version text;

-- 2. Cross-device assessment draft & resume state (non-destructive)
create table if not exists public.assessment_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  stage text not null,
  question_bank_version text not null default 'class12-v4',
  stream_id text not null default '',
  answers jsonb not null default '{}'::jsonb,
  active_index integer not null default 0,
  updated_at timestamptz not null default now(),
  constraint assessment_sessions_user_stage_unique unique (user_id, stage)
);

create index if not exists assessment_sessions_user_updated_idx
  on public.assessment_sessions (user_id, updated_at desc);

drop trigger if exists assessment_sessions_touch on public.assessment_sessions;
create trigger assessment_sessions_touch
  before update on public.assessment_sessions
  for each row execute function public.touch_updated_at();

alter table public.assessment_sessions enable row level security;

drop policy if exists "assessment sessions owner" on public.assessment_sessions;
create policy "assessment sessions owner"
  on public.assessment_sessions for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 3. Optional consent-based parent-student link table (parent preferences never overwrite student results)
create table if not exists public.parent_student_links (
  id uuid primary key default gen_random_uuid(),
  student_user_id uuid not null references auth.users(id) on delete cascade,
  parent_user_id uuid references auth.users(id) on delete set null,
  invite_code text not null unique,
  consent_granted boolean not null default false,
  status text not null default 'pending' check (status in ('pending', 'linked', 'revoked')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists parent_student_links_student_idx
  on public.parent_student_links (student_user_id, created_at desc);

create index if not exists parent_student_links_parent_idx
  on public.parent_student_links (parent_user_id, created_at desc);

drop trigger if exists parent_student_links_touch on public.parent_student_links;
create trigger parent_student_links_touch
  before update on public.parent_student_links
  for each row execute function public.touch_updated_at();

alter table public.parent_student_links enable row level security;

drop policy if exists "parent links student manage" on public.parent_student_links;
create policy "parent links student manage"
  on public.parent_student_links for all
  using (auth.uid() = student_user_id)
  with check (auth.uid() = student_user_id);

drop policy if exists "parent links linked parent read" on public.parent_student_links;
create policy "parent links linked parent read"
  on public.parent_student_links for select
  using (auth.uid() = parent_user_id and consent_granted = true and status = 'linked');
