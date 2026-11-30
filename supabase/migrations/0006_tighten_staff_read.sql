-- Migration 0006: Limit profiles staff read policy to super_admin and admin only

drop policy if exists "profiles staff read" on public.profiles;
create policy "profiles staff read"
  on public.profiles for select
  using (public.has_role(array['super_admin', 'admin']::public.app_role[]));
