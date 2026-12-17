-- Migration 0011: Cross-account parent invitation workflow, invite expiry/reuse protection,
-- consent-gated alignment RPCs, and tightened parent-student RLS.

-- 1. Extend parent_student_links with expiration, single-use claim timestamp, and revocation timestamp
alter table public.parent_student_links
  add column if not exists expires_at timestamptz not null default (now() + interval '7 days'),
  add column if not exists claimed_at timestamptz,
  add column if not exists revoked_at timestamptz;

-- Ensure at most one active pending invite per student at any moment
create unique index if not exists parent_student_links_one_pending_per_student_uidx
  on public.parent_student_links (student_user_id)
  where status = 'pending';

create index if not exists parent_student_links_pending_code_idx
  on public.parent_student_links (invite_code)
  where status = 'pending';

-- 2. Replace permissive student `for all` policy with explicit least-privilege student policies
drop policy if exists "parent links student manage" on public.parent_student_links;

drop policy if exists "parent links student read" on public.parent_student_links;
create policy "parent links student read"
  on public.parent_student_links for select
  using (auth.uid() = student_user_id);

drop policy if exists "parent links student insert" on public.parent_student_links;
create policy "parent links student insert"
  on public.parent_student_links for insert
  with check (
    auth.uid() = student_user_id
    and parent_user_id is null
    and status = 'pending'
  );

drop policy if exists "parent links student update" on public.parent_student_links;
create policy "parent links student update"
  on public.parent_student_links for update
  using (auth.uid() = student_user_id)
  with check (
    auth.uid() = student_user_id
    and status in ('pending', 'linked', 'revoked')
  );

drop policy if exists "parent links student delete" on public.parent_student_links;
create policy "parent links student delete"
  on public.parent_student_links for delete
  using (auth.uid() = student_user_id);

-- Linked parent read remains strictly gated on linked status + active student consent
drop policy if exists "parent links linked parent read" on public.parent_student_links;
create policy "parent links linked parent read"
  on public.parent_student_links for select
  using (
    auth.uid() = parent_user_id
    and status = 'linked'
    and consent_granted = true
  );

-- 3. Student creates a 7-day single-use invite code (automatically revoking any older pending code)
create or replace function public.create_parent_invite(p_grant_consent boolean default true)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_role public.app_role;
  v_alphabet constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  v_bytes bytea;
  v_code text := '';
  v_idx int;
  v_row public.parent_student_links%rowtype;
begin
  if v_uid is null then
    raise exception 'Authentication required to generate a parent invite';
  end if;

  select role into v_role from public.profiles where id = v_uid;
  if v_role = 'parent' then
    raise exception 'Only Student accounts can generate a parent invite code. Switch your role to Student in Settings.';
  end if;

  -- Revoke any prior unclaimed pending invite for hygiene
  update public.parent_student_links
  set status = 'revoked',
      consent_granted = false,
      revoked_at = now()
  where student_user_id = v_uid
    and status = 'pending';

  -- Generate 8-char unambiguous random code (e.g. K7M4P9Q2)
  v_bytes := extensions.gen_random_bytes(8);
  for v_idx in 0..7 loop
    v_code := v_code || substr(v_alphabet, (get_byte(v_bytes, v_idx) % length(v_alphabet)) + 1, 1);
  end loop;

  insert into public.parent_student_links (
    student_user_id,
    invite_code,
    consent_granted,
    status,
    expires_at
  )
  values (
    v_uid,
    v_code,
    coalesce(p_grant_consent, true),
    'pending',
    now() + interval '7 days'
  )
  returning * into v_row;

  return jsonb_build_object(
    'id', v_row.id,
    'invite_code', v_row.invite_code,
    'consent_granted', v_row.consent_granted,
    'status', v_row.status,
    'expires_at', v_row.expires_at,
    'created_at', v_row.created_at
  );
end;
$$;

-- 4. Authenticated Parent claims a valid, unexpired, unused invite code atomically
create or replace function public.claim_parent_invite(p_invite_code text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_role public.app_role;
  v_code text := upper(regexp_replace(trim(coalesce(p_invite_code, '')), '[^A-Za-z0-9]', '', 'g'));
  v_link public.parent_student_links%rowtype;
  v_student_name text;
begin
  if v_uid is null then
    raise exception 'Please sign in as a Parent before claiming an invite code.';
  end if;

  if length(v_code) < 6 then
    raise exception 'Please enter a valid invite code.';
  end if;

  select role into v_role from public.profiles where id = v_uid;
  if v_role is distinct from 'parent' then
    raise exception 'Only Parent accounts can claim a student invite code. Switch your role to Parent or sign in with a Parent account.';
  end if;

  select * into v_link
  from public.parent_student_links
  where upper(regexp_replace(invite_code, '[^A-Za-z0-9]', '', 'g')) = v_code
  for update;

  if not found then
    raise exception 'Invite code not found. Double-check the code shared by the student.';
  end if;

  if v_link.student_user_id = v_uid then
    raise exception 'You cannot claim your own student invite code.';
  end if;

  if v_link.status = 'revoked' then
    raise exception 'This invite code has been revoked by the student.';
  end if;

  if v_link.status = 'linked' or v_link.parent_user_id is not null then
    if v_link.parent_user_id = v_uid then
      select full_name into v_student_name from public.profiles where id = v_link.student_user_id;
      return jsonb_build_object(
        'link_id', v_link.id,
        'status', v_link.status,
        'consent_granted', v_link.consent_granted,
        'claimed_at', v_link.claimed_at,
        'student_name', coalesce(v_student_name, 'Student'),
        'already_linked_to_caller', true
      );
    end if;
    raise exception 'This invite code has already been claimed.';
  end if;

  if v_link.expires_at <= now() then
    update public.parent_student_links
    set status = 'revoked',
        consent_granted = false,
        revoked_at = now()
    where id = v_link.id;
    raise exception 'This invite code has expired. Ask the student to generate a new invite code.';
  end if;

  update public.parent_student_links
  set parent_user_id = v_uid,
      status = 'linked',
      claimed_at = now()
  where id = v_link.id
    and status = 'pending'
    and parent_user_id is null
  returning * into v_link;

  select full_name into v_student_name from public.profiles where id = v_link.student_user_id;

  return jsonb_build_object(
    'link_id', v_link.id,
    'status', v_link.status,
    'consent_granted', v_link.consent_granted,
    'claimed_at', v_link.claimed_at,
    'student_name', coalesce(v_student_name, 'Student'),
    'already_linked_to_caller', false
  );
end;
$$;

-- 5. Student updates sharing consent or revokes parent access cleanly
create or replace function public.set_parent_link_consent(p_link_id uuid, p_consent boolean)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_row public.parent_student_links%rowtype;
begin
  if v_uid is null then
    raise exception 'Authentication required';
  end if;

  update public.parent_student_links
  set consent_granted = coalesce(p_consent, false)
  where id = p_link_id
    and student_user_id = v_uid
    and status in ('pending', 'linked')
  returning * into v_row;

  if not found then
    raise exception 'Active link not found or access denied';
  end if;

  return jsonb_build_object(
    'id', v_row.id,
    'status', v_row.status,
    'consent_granted', v_row.consent_granted
  );
end;
$$;

create or replace function public.revoke_parent_link(p_link_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_row public.parent_student_links%rowtype;
begin
  if v_uid is null then
    raise exception 'Authentication required';
  end if;

  update public.parent_student_links
  set status = 'revoked',
      consent_granted = false,
      revoked_at = now()
  where id = p_link_id
    and student_user_id = v_uid
  returning * into v_row;

  if not found then
    raise exception 'Link not found or access denied';
  end if;

  return jsonb_build_object(
    'id', v_row.id,
    'status', v_row.status,
    'consent_granted', v_row.consent_granted,
    'revoked_at', v_row.revoked_at
  );
end;
$$;

-- 6. Read-only, consent-gated cross-account alignment RPCs (never exposes student email/phone or non-Class-12 records)
create or replace function public.get_linked_student_class12_alignment()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_role public.app_role;
  v_link public.parent_student_links%rowtype;
  v_student_name text;
  v_result jsonb;
  v_created_at timestamptz;
begin
  if v_uid is null then
    return null;
  end if;

  select role into v_role from public.profiles where id = v_uid;
  if v_role is distinct from 'parent' then
    return null;
  end if;

  select * into v_link
  from public.parent_student_links
  where parent_user_id = v_uid
    and status = 'linked'
    and consent_granted = true
  order by claimed_at desc nulls last, updated_at desc
  limit 1;

  if not found then
    return null;
  end if;

  select full_name into v_student_name from public.profiles where id = v_link.student_user_id;

  select a.result, a.created_at
  into v_result, v_created_at
  from public.assessments a
  where a.user_id = v_link.student_user_id
    and a.stage = 'twelfth'
    and a.kind = 'stream'
  order by a.created_at desc
  limit 1;

  return jsonb_build_object(
    'link_id', v_link.id,
    'student_name', coalesce(v_student_name, 'Student'),
    'consent_granted', v_link.consent_granted,
    'linked_at', v_link.claimed_at,
    'assessment_created_at', v_created_at,
    'student_outcome', case
      when v_result is not null then jsonb_build_object('kind', 'stream', 'result', v_result)
      else null
    end
  );
end;
$$;

create or replace function public.get_linked_parent_class12_alignment()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_link public.parent_student_links%rowtype;
  v_parent_name text;
  v_result jsonb;
  v_created_at timestamptz;
begin
  if v_uid is null then
    return null;
  end if;

  select * into v_link
  from public.parent_student_links
  where student_user_id = v_uid
    and status = 'linked'
    and consent_granted = true
    and parent_user_id is not null
  order by claimed_at desc nulls last, updated_at desc
  limit 1;

  if not found then
    return null;
  end if;

  select full_name into v_parent_name from public.profiles where id = v_link.parent_user_id;

  select a.result, a.created_at
  into v_result, v_created_at
  from public.assessments a
  where a.user_id = v_link.parent_user_id
    and a.stage = 'parent'
    and a.kind = 'parent'
    and (a.profile ->> 'parentSectionId') = 'in_12th'
  order by a.created_at desc
  limit 1;

  return jsonb_build_object(
    'link_id', v_link.id,
    'parent_name', coalesce(v_parent_name, 'Parent / Guardian'),
    'consent_granted', v_link.consent_granted,
    'linked_at', v_link.claimed_at,
    'assessment_created_at', v_created_at,
    'parent_outcome', case
      when v_result is not null then jsonb_build_object('kind', 'parent', 'result', v_result)
      else null
    end
  );
end;
$$;

-- Lock down execute grants to authenticated users only
revoke all on function public.create_parent_invite(boolean) from public, anon;
grant execute on function public.create_parent_invite(boolean) to authenticated;

revoke all on function public.claim_parent_invite(text) from public, anon;
grant execute on function public.claim_parent_invite(text) to authenticated;

revoke all on function public.set_parent_link_consent(uuid, boolean) from public, anon;
grant execute on function public.set_parent_link_consent(uuid, boolean) to authenticated;

revoke all on function public.revoke_parent_link(uuid) from public, anon;
grant execute on function public.revoke_parent_link(uuid) to authenticated;

revoke all on function public.get_linked_student_class12_alignment() from public, anon;
grant execute on function public.get_linked_student_class12_alignment() to authenticated;

revoke all on function public.get_linked_parent_class12_alignment() from public, anon;
grant execute on function public.get_linked_parent_class12_alignment() to authenticated;
