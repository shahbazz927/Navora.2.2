-- Migration 0002: Dashboard saved reports, roadmap progress, human mentor requests, and Pro interest

create table if not exists public.saved_reports (
  user_id uuid not null references auth.users(id) on delete cascade,
  id text not null,
  title text not null,
  subtitle text not null,
  stage_label text not null,
  outcome jsonb not null,
  created_at timestamptz not null default now(),
  primary key (user_id, id)
);

create table if not exists public.roadmap_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  completed_stages text[] not null default '{}',
  updated_at timestamptz not null default now()
);

create table if not exists public.mentor_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  request_type text not null check (request_type in ('call', 'question')),
  name text not null,
  contact text not null,
  stage text not null,
  topic text not null,
  slot text,
  question text,
  mentor_name text,
  status text not null default 'Submitted',
  created_at timestamptz not null default now()
);

create table if not exists public.pro_interest (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  plan text not null,
  created_at timestamptz not null default now()
);

create index if not exists saved_reports_user_created_idx
  on public.saved_reports (user_id, created_at desc);

create index if not exists mentor_requests_user_created_idx
  on public.mentor_requests (user_id, created_at desc);

drop trigger if exists roadmap_progress_touch on public.roadmap_progress;
create trigger roadmap_progress_touch
  before update on public.roadmap_progress
  for each row execute function public.touch_updated_at();

alter table public.saved_reports enable row level security;
alter table public.roadmap_progress enable row level security;
alter table public.mentor_requests enable row level security;
alter table public.pro_interest enable row level security;

drop policy if exists "saved reports owner" on public.saved_reports;
create policy "saved reports owner"
  on public.saved_reports for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "roadmap progress owner" on public.roadmap_progress;
create policy "roadmap progress owner"
  on public.roadmap_progress for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "mentor requests owner" on public.mentor_requests;
create policy "mentor requests owner"
  on public.mentor_requests for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "pro interest owner" on public.pro_interest;
create policy "pro interest owner"
  on public.pro_interest for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
