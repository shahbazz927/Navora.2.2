-- Migration 0003: Profile mobile number, safe role transitions, and idempotent guest-to-user assessment preservation

alter table public.profiles
  add column if not exists mobile text,
  add column if not exists country_code text not null default '+91';

alter table public.assessments
  add column if not exists client_id text;

create unique index if not exists assessments_user_client_id_uidx
  on public.assessments (user_id, client_id)
  where user_id is not null and client_id is not null;

-- Allow authenticated owners to upsert assessments idempotently by (user_id, client_id)
drop policy if exists "assessments owner update" on public.assessments;
create policy "assessments owner update"
  on public.assessments for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Persist name, mobile, country_code, and student/parent role safely on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  requested text := coalesce(new.raw_user_meta_data ->> 'requested_role', 'student');
  safe_role public.app_role := case
    when requested = 'parent' then 'parent'::public.app_role
    else 'student'::public.app_role
  end;
begin
  insert into public.profiles (id, email, full_name, mobile, country_code, role)
  values (
    new.id,
    new.email,
    coalesce(nullif(new.raw_user_meta_data ->> 'full_name', ''), split_part(new.email, '@', 1)),
    nullif(new.raw_user_meta_data ->> 'mobile', ''),
    coalesce(nullif(new.raw_user_meta_data ->> 'country_code', ''), '+91'),
    safe_role
  )
  on conflict (id) do update
    set email = excluded.email,
        full_name = coalesce(nullif(excluded.full_name, ''), public.profiles.full_name),
        mobile = coalesce(nullif(excluded.mobile, ''), public.profiles.mobile),
        country_code = coalesce(nullif(excluded.country_code, ''), public.profiles.country_code);
  return new;
end;
$$;

-- Permit user settings toggles strictly between student <-> parent while blocking staff/admin escalation
create or replace function public.prevent_role_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.role <> old.role and auth.role() <> 'service_role' then
    if not (old.role in ('student', 'parent') and new.role in ('student', 'parent')) then
      raise exception 'Role changes require an administrator';
    end if;
  end if;
  return new;
end;
$$;
