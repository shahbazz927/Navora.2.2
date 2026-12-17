-- Migration 0005: Record sign-up age/privacy consent timestamp and version on profiles

alter table public.profiles
  add column if not exists consent_at timestamptz,
  add column if not exists consent_version text;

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
  insert into public.profiles (id, email, full_name, mobile, country_code, role, consent_at, consent_version)
  values (
    new.id,
    new.email,
    coalesce(nullif(new.raw_user_meta_data ->> 'full_name', ''), split_part(new.email, '@', 1)),
    nullif(new.raw_user_meta_data ->> 'mobile', ''),
    coalesce(nullif(new.raw_user_meta_data ->> 'country_code', ''), '+91'),
    safe_role,
    nullif(new.raw_user_meta_data ->> 'consent_at', '')::timestamptz,
    nullif(new.raw_user_meta_data ->> 'consent_version', '')
  )
  on conflict (id) do update
    set email = excluded.email,
        full_name = coalesce(nullif(excluded.full_name, ''), public.profiles.full_name),
        mobile = coalesce(nullif(excluded.mobile, ''), public.profiles.mobile),
        country_code = coalesce(nullif(excluded.country_code, ''), public.profiles.country_code),
        consent_at = coalesce(excluded.consent_at, public.profiles.consent_at),
        consent_version = coalesce(excluded.consent_version, public.profiles.consent_version);
  return new;
end;
$$;
