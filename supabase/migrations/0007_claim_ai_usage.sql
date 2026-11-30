-- Migration 0007: Atomic rate-limit claim RPC for the AI mentor edge function

create or replace function public.claim_ai_usage(p_user uuid, p_guest text, p_limit int)
returns bigint
language plpgsql
security definer
set search_path = public
as $$
declare
  used int;
  new_id bigint;
begin
  perform pg_advisory_xact_lock(hashtext(coalesce(p_user::text, p_guest, '')));
  select count(*) into used
  from public.ai_usage
  where created_at >= now() - interval '24 hours'
    and ((p_user is not null and user_id = p_user)
      or (p_user is null and guest_key = p_guest));
  if used >= p_limit then
    return null;
  end if;
  insert into public.ai_usage (user_id, guest_key)
  values (p_user, p_guest)
  returning id into new_id;
  return new_id;
end;
$$;

revoke all on function public.claim_ai_usage(uuid, text, int) from public, anon, authenticated;
grant execute on function public.claim_ai_usage(uuid, text, int) to service_role;
