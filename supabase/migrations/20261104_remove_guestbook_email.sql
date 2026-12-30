-- ═══════════════════════════════════════════════════════════════════
-- FORVALA — Privacy migration: stop exposing visitor emails
-- ═══════════════════════════════════════════════════════════════════
-- WHY: the table previously stored `user_email` and the anon role could read
-- every row (`for select using (true)`), so any visitor could dump everyone's
-- email through the public REST endpoint. The UI claimed emails were private.
--
-- This migration:
--   1. adds a boolean `is_admin` (server-stamped, no PII)
--   2. backfills it for existing admin rows
--   3. DROPS the `user_email` column entirely
--   4. installs the trigger that stamps `is_admin` on every new insert
--
-- RUN THIS IN: Supabase Dashboard → SQL Editor → New query → Run.
-- Safe to run more than once (all statements are idempotent).

-- 1. Add the non-PII admin flag
alter table public.guestbook_messages
  add column if not exists is_admin boolean not null default false;

-- 2. Backfill: mark existing rows whose author was the owner
update public.guestbook_messages
  set is_admin = true
  where user_email = 'fathanorvala1@gmail.com';

-- 3. Remove the leaked PII column
alter table public.guestbook_messages
  drop column if exists user_email;

-- 4. Stamp the flag server-side on every insert (client never sends email)
create or replace function public.stamp_message_admin_flag()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  new.is_admin := coalesce(
    (auth.jwt() ->> 'email') = 'fathanorvala1@gmail.com',
    false
  );
  return new;
end;
$$;

drop trigger if exists trg_stamp_message_admin_flag on public.guestbook_messages;
create trigger trg_stamp_message_admin_flag
  before insert on public.guestbook_messages
  for each row execute function public.stamp_message_admin_flag();

-- Verify:
--   select column_name from information_schema.columns
--   where table_name = 'guestbook_messages' order by ordinal_position;
-- Expect: id, user_id, user_name, user_avatar, is_admin, message, created_at
--         (no user_email)
