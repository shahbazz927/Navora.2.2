create extension if not exists "pgcrypto";

do $$
begin
  create type public.app_role as enum (
    'super_admin',
    'admin',
    'content_manager',
    'career_data_manager',
    'support_staff',
    'analyst',
    'student',
    'parent'
  );
exception
  when duplicate_object then null;
end $$;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  role public.app_role not null default 'student',
  stage text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.assessments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  guest_id text,
  kind text not null check (kind in ('degree', 'stream', 'parent')),
  stage text not null,
  version integer not null default 1,
  profile jsonb not null,
  result jsonb not null,
  created_at timestamptz not null default now(),
  constraint assessments_owner_present check (user_id is not null or guest_id is not null)
);

create table if not exists public.saved_careers (
  user_id uuid not null references auth.users(id) on delete cascade,
  job_id text not null,
  role text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, job_id)
);

create table if not exists public.ai_usage (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) on delete set null,
  guest_key text,
  created_at timestamptz not null default now()
);

create index if not exists assessments_user_created_idx
  on public.assessments (user_id, created_at desc);

create index if not exists assessments_guest_created_idx
  on public.assessments (guest_id, created_at desc);

create index if not exists ai_usage_created_idx
  on public.ai_usage (created_at desc);

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_touch on public.profiles;
create trigger profiles_touch
  before update on public.profiles
  for each row execute function public.touch_updated_at();

create or replace function public.prevent_role_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.role <> old.role and auth.role() <> 'service_role' then
    raise exception 'Role changes require an administrator';
  end if;
  return new;
end;
$$;

drop trigger if exists profiles_prevent_role_change on public.profiles;
create trigger profiles_prevent_role_change
  before update on public.profiles
  for each row execute function public.prevent_role_change();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1))
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.has_role(required public.app_role[])
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = any (required)
  );
$$;

alter table public.profiles enable row level security;
alter table public.assessments enable row level security;
alter table public.saved_careers enable row level security;
alter table public.ai_usage enable row level security;

drop policy if exists "profiles self read" on public.profiles;
create policy "profiles self read"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "profiles self insert" on public.profiles;
create policy "profiles self insert"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "profiles self update" on public.profiles;
create policy "profiles self update"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

drop policy if exists "profiles staff read" on public.profiles;
create policy "profiles staff read"
  on public.profiles for select
  using (public.has_role(array['super_admin', 'admin', 'support_staff', 'analyst']::public.app_role[]));

drop policy if exists "assessments owner read" on public.assessments;
create policy "assessments owner read"
  on public.assessments for select
  using (auth.uid() = user_id);

drop policy if exists "assessments owner insert" on public.assessments;
create policy "assessments owner insert"
  on public.assessments for insert
  with check (auth.uid() = user_id);

drop policy if exists "assessments owner delete" on public.assessments;
create policy "assessments owner delete"
  on public.assessments for delete
  using (auth.uid() = user_id);

drop policy if exists "assessments staff read" on public.assessments;
create policy "assessments staff read"
  on public.assessments for select
  using (public.has_role(array['super_admin', 'admin', 'analyst']::public.app_role[]));

drop policy if exists "saved careers owner" on public.saved_careers;
create policy "saved careers owner"
  on public.saved_careers for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
