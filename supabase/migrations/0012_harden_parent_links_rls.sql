-- Migration 0012: Harden parent_student_links table RLS and privileges
-- Removes direct authenticated INSERT/UPDATE/DELETE access so all state mutations
-- flow exclusively through SECURITY DEFINER RPCs (create_parent_invite, claim_parent_invite,
-- set_parent_link_consent, revoke_parent_link).

-- 1. Drop direct-write student policies on parent_student_links
drop policy if exists "parent links student insert" on public.parent_student_links;
drop policy if exists "parent links student update" on public.parent_student_links;
drop policy if exists "parent links student delete" on public.parent_student_links;

-- 2. Revoke direct table write privileges from authenticated (and ensure anon/public remain blocked)
revoke insert, update, delete on table public.parent_student_links from authenticated;
revoke all on table public.parent_student_links from public, anon;

-- 3. Preserve SELECT privilege strictly for authenticated users (scoped by RLS)
grant select on table public.parent_student_links to authenticated;

-- 4. Re-affirm least-privilege SELECT policies (student owner read + consent-gated linked parent read)
drop policy if exists "parent links student read" on public.parent_student_links;
create policy "parent links student read"
  on public.parent_student_links for select
  using (auth.uid() = student_user_id);

drop policy if exists "parent links linked parent read" on public.parent_student_links;
create policy "parent links linked parent read"
  on public.parent_student_links for select
  using (
    auth.uid() = parent_user_id
    and status = 'linked'
    and consent_granted = true
  );
