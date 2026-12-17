-- Migration 0004: Performance indexes and owner-scoped read access for AI quota sync

create index if not exists profiles_email_idx
  on public.profiles (email)
  where email is not null;

create index if not exists ai_usage_user_created_idx
  on public.ai_usage (user_id, created_at desc)
  where user_id is not null;

create index if not exists ai_usage_guest_created_idx
  on public.ai_usage (guest_key, created_at desc)
  where guest_key is not null;

-- Allow authenticated owners to read their own 24h AI usage count without permitting client writes
drop policy if exists "ai_usage owner read" on public.ai_usage;
create policy "ai_usage owner read"
  on public.ai_usage for select
  using (auth.uid() = user_id);
