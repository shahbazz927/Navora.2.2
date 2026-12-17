-- Migration 0008: Per-skill saved state and progress

create table if not exists public.skill_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  skill_id text not null,
  status text not null default 'not-started'
    check (status in ('not-started', 'exploring', 'learning', 'practising', 'applied')),
  saved boolean not null default false,
  note text,
  updated_at timestamptz not null default now(),
  primary key (user_id, skill_id)
);

create index if not exists skill_progress_user_updated_idx
  on public.skill_progress (user_id, updated_at desc);

drop trigger if exists skill_progress_touch on public.skill_progress;
create trigger skill_progress_touch
  before update on public.skill_progress
  for each row execute function public.touch_updated_at();

alter table public.skill_progress enable row level security;

drop policy if exists "skill progress owner" on public.skill_progress;
create policy "skill progress owner"
  on public.skill_progress for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
