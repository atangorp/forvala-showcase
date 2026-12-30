-- ═══════════════════════════════════════════════════════════════════
-- FORVALA — Public Guestbook & Community Wall Schema (Safe & Idempotent)
-- Supabase PostgreSQL + Row Level Security (RLS) + Realtime
-- ═══════════════════════════════════════════════════════════════════

-- 1. Buat Tabel Messages jika belum ada
--    NOTE: there is intentionally NO user_email column. Visitor emails must
--    never be readable through the public anon role. The owner/admin badge is
--    derived server-side into `is_admin` by the trigger below.
create table if not exists public.guestbook_messages (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  user_name text not null,
  user_avatar text,
  is_admin boolean not null default false,
  message text not null check (char_length(trim(message)) > 0 and char_length(message) <= 300),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Pastikan Row Level Security (RLS) aktif
alter table public.guestbook_messages enable row level security;

-- 3. Kebijakan Keamanan (Drop dulu jika sudah ada agar bisa dijalankan berulang kali tanpa error):

-- A. Semua orang (termasuk visitor tanpa login) bisa membaca pesan publik
drop policy if exists "Public messages are viewable by everyone" on public.guestbook_messages;
create policy "Public messages are viewable by everyone"
  on public.guestbook_messages
  for select
  using (true);

-- B. Hanya user yang sudah login (terverifikasi Google/GitHub) yang bisa kirim pesan
drop policy if exists "Authenticated users can post message" on public.guestbook_messages;
create policy "Authenticated users can post message"
  on public.guestbook_messages
  for insert
  with check (auth.uid() = user_id);

-- C. User bisa menghapus pesannya sendiri, atau Admin (fathanorvala1@gmail.com) bisa menghapus pesan siapapun
drop policy if exists "Users or Admin can delete messages" on public.guestbook_messages;
create policy "Users or Admin can delete messages"
  on public.guestbook_messages
  for delete
  using (
    auth.uid() = user_id
    or (auth.jwt() ->> 'email') = 'fathanorvala1@gmail.com'
  );

-- D. Penanda admin di-stamp di sisi server. Klien tidak pernah mengirim email,
--    jadi tidak ada PII yang tersimpan di tabel publik.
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

-- 4. Aktifkan Fitur Realtime secara aman (cek apakah sudah terdaftar sebelumnya)
do $$
begin
  if not exists (
    select 1 from pg_publication_tables 
    where pubname = 'supabase_realtime' and tablename = 'guestbook_messages'
  ) then
    alter publication supabase_realtime add table public.guestbook_messages;
  end if;
end $$;
