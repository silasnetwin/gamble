-- Supabase Setup für Golden Spin
-- 1) Tabellen anlegen
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique,
  display_name text,
  bio text default '',
  avatar_url text default '',
  banner_url text default '',
  name_effect text default 'none',
  level int default 1,
  xp bigint default 0,
  balance bigint default 0,
  invested bigint default 0,
  revenue bigint default 0,
  best_win bigint default 0,
  is_admin boolean not null default false,
  spins bigint default 0,
  playtime_ms bigint default 0,
  is_public boolean default true,
  show_balance boolean default true,
  show_stats boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.messages (
  id bigint generated always as identity primary key,
  user_id uuid references public.profiles(id) on delete set null,
  content text not null,
  win_amount bigint,
  win_mult numeric,
  created_at timestamptz default now()
);

-- 2) RLS aktivieren
alter table public.profiles enable row level security;
alter table public.messages enable row level security;

-- Profiles: jeder darf öffentliche Profile lesen, User darf eigenes lesen/schreiben
drop policy if exists "public read profiles" on public.profiles;
create policy "public read profiles" on public.profiles for select using (is_public = true or auth.uid() = id);
drop policy if exists "own profile insert" on public.profiles;
create policy "own profile insert" on public.profiles for insert with check (auth.uid() = id);
drop policy if exists "own profile update" on public.profiles;
create policy "own profile update" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

-- Messages: lesen für alle (für Demo), schreiben nur eingeloggte User
drop policy if exists "read messages" on public.messages;
create policy "read messages" on public.messages for select using (true);
drop policy if exists "insert own messages" on public.messages;
create policy "insert own messages" on public.messages for insert with check (auth.uid() = user_id);

-- 3) Storage Bucket "profiles" für Avatar/Banner
insert into storage.buckets (id, name, public)
values ('profiles', 'profiles', true)
on conflict (id) do nothing;

drop policy if exists "profiles public read" on storage.objects;
create policy "profiles public read" on storage.objects
  for select using (bucket_id = 'profiles');

drop policy if exists "profiles user insert" on storage.objects;
create policy "profiles user insert" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'profiles' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "profiles user update" on storage.objects;
create policy "profiles user update" on storage.objects
  for update to authenticated
  using (bucket_id = 'profiles' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "profiles user delete" on storage.objects;
create policy "profiles user delete" on storage.objects
  for delete to authenticated
  using (bucket_id = 'profiles' and (storage.foldername(name))[1] = auth.uid()::text);

-- 4) Freundschaften & DMs
create table if not exists public.friendships (
  id bigint generated always as identity primary key,
  requester_id uuid not null references public.profiles(id) on delete cascade,
  addressee_id uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending','accepted','declined')),
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique (requester_id, addressee_id),
  check (requester_id <> addressee_id)
);

create table if not exists public.dm_messages (
  id bigint generated always as identity primary key,
  sender_id uuid not null references public.profiles(id) on delete cascade,
  receiver_id uuid not null references public.profiles(id) on delete cascade,
  content text not null,
  created_at timestamptz default now(),
  check (sender_id <> receiver_id)
);

alter table public.friendships enable row level security;
alter table public.dm_messages enable row level security;

drop policy if exists "friendships read own" on public.friendships;
create policy "friendships read own" on public.friendships for select
  using (auth.uid() = requester_id or auth.uid() = addressee_id);
drop policy if exists "friendships insert own" on public.friendships;
create policy "friendships insert own" on public.friendships for insert
  with check (auth.uid() = requester_id);
drop policy if exists "friendships update addressee" on public.friendships;
create policy "friendships update addressee" on public.friendships for update
  using (auth.uid() = addressee_id or auth.uid() = requester_id);

drop policy if exists "dm read own" on public.dm_messages;
create policy "dm read own" on public.dm_messages for select
  using (auth.uid() = sender_id or auth.uid() = receiver_id);
drop policy if exists "dm insert own" on public.dm_messages;
create policy "dm insert own" on public.dm_messages for insert
  with check (auth.uid() = sender_id);

-- 5) Message Edit/Delete/Reactions
alter table public.messages add column if not exists edited_at timestamptz;
alter table public.messages add column if not exists deleted boolean default false;
alter table public.dm_messages add column if not exists edited_at timestamptz;
alter table public.dm_messages add column if not exists deleted boolean default false;

drop policy if exists "update own messages" on public.messages;
create policy "update own messages" on public.messages for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "delete own messages" on public.messages;
create policy "delete own messages" on public.messages for delete using (auth.uid() = user_id);

drop policy if exists "update own dm" on public.dm_messages;
create policy "update own dm" on public.dm_messages for update using (auth.uid() = sender_id) with check (auth.uid() = sender_id);
drop policy if exists "delete own dm" on public.dm_messages;
create policy "delete own dm" on public.dm_messages for delete using (auth.uid() = sender_id);

create table if not exists public.message_reactions (
  id bigint generated always as identity primary key,
  message_id bigint not null references public.messages(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  emoji text not null,
  created_at timestamptz default now(),
  unique (message_id, user_id, emoji)
);
create table if not exists public.dm_reactions (
  id bigint generated always as identity primary key,
  message_id bigint not null references public.dm_messages(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  emoji text not null,
  created_at timestamptz default now(),
  unique (message_id, user_id, emoji)
);
alter table public.message_reactions enable row level security;
alter table public.dm_reactions enable row level security;

drop policy if exists "read message reactions" on public.message_reactions;
create policy "read message reactions" on public.message_reactions for select using (true);
drop policy if exists "insert own message reaction" on public.message_reactions;
create policy "insert own message reaction" on public.message_reactions for insert with check (auth.uid() = user_id);
drop policy if exists "delete own message reaction" on public.message_reactions;
create policy "delete own message reaction" on public.message_reactions for delete using (auth.uid() = user_id);

drop policy if exists "read dm reactions" on public.dm_reactions;
create policy "read dm reactions" on public.dm_reactions for select using (
  exists (select 1 from public.dm_messages m where m.id = message_id and (m.sender_id = auth.uid() or m.receiver_id = auth.uid()))
);
drop policy if exists "insert own dm reaction" on public.dm_reactions;
create policy "insert own dm reaction" on public.dm_reactions for insert with check (auth.uid() = user_id);
drop policy if exists "delete own dm reaction" on public.dm_reactions;
create policy "delete own dm reaction" on public.dm_reactions for delete using (auth.uid() = user_id);

-- 6) Realtime aktivieren (für Live-Updates)
do $$ begin
  alter publication supabase_realtime add table public.messages;
exception when duplicate_object then null; end $$;
do $$ begin
  alter publication supabase_realtime add table public.friendships;
exception when duplicate_object then null; end $$;
do $$ begin
  alter publication supabase_realtime add table public.dm_messages;
exception when duplicate_object then null; end $$;
do $$ begin
  alter publication supabase_realtime add table public.message_reactions;
exception when duplicate_object then null; end $$;
do $$ begin
  alter publication supabase_realtime add table public.dm_reactions;
exception when duplicate_object then null; end $$;

-- Extra: Playtime
alter table public.profiles add column if not exists playtime_ms bigint default 0;

-- 7) Schema-Cache neu laden
notify pgrst, 'reload schema';

-- 8) Gespeicherte Runden / Replay-Videos
create table if not exists public.saved_wins (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  amount bigint not null default 0,
  mult numeric not null default 0,
  bet bigint not null default 0,
  grid jsonb not null,
  win_data jsonb,
  video_url text,
  created_at timestamptz default now()
);
alter table public.saved_wins enable row level security;
drop policy if exists "saved wins read public" on public.saved_wins;
create policy "saved wins read public" on public.saved_wins for select using (
  exists (select 1 from public.profiles p where p.id = user_id and (p.is_public = true or p.id = auth.uid()))
);
drop policy if exists "saved wins insert own" on public.saved_wins;
create policy "saved wins insert own" on public.saved_wins for insert with check (auth.uid() = user_id);
drop policy if exists "saved wins delete own" on public.saved_wins;
create policy "saved wins delete own" on public.saved_wins for delete using (auth.uid() = user_id);

insert into storage.buckets (id, name, public) values ('replays','replays',true) on conflict (id) do nothing;
drop policy if exists "replays public read" on storage.objects;
create policy "replays public read" on storage.objects for select using (bucket_id = 'replays');
drop policy if exists "replays user insert" on storage.objects;
create policy "replays user insert" on storage.objects for insert to authenticated with check (bucket_id = 'replays' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "replays user delete" on storage.objects;
create policy "replays user delete" on storage.objects for delete to authenticated using (bucket_id = 'replays' and (storage.foldername(name))[1] = auth.uid()::text);

do $$ begin alter publication supabase_realtime add table public.saved_wins; exception when duplicate_object then null; end $$;
notify pgrst, 'reload schema';


-- Security hardening: prevent self-escalation to admin
create or replace function public.prevent_is_admin_self_escalation()
returns trigger
language plpgsql
security definer
as $$
begin
  if new.is_admin is distinct from old.is_admin then
    if not exists (select 1 from public.profiles p where p.id = auth.uid() and p.is_admin = true) then
      new.is_admin := old.is_admin;
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_prevent_is_admin_self_escalation on public.profiles;
create trigger trg_prevent_is_admin_self_escalation
  before update on public.profiles
  for each row execute function public.prevent_is_admin_self_escalation();

-- Tightened friendships update policy
drop policy if exists "friendships update addressee" on public.friendships;
create policy "friendships update addressee" on public.friendships
  for update
  using ((auth.uid() = addressee_id) or (auth.uid() = requester_id))
  with check (
    (auth.uid() = addressee_id and status in ('accepted','declined'))
    or
    (auth.uid() = requester_id and status = 'declined')
  );

-- 9) Stabile öffentliche UUID pro User (auch für bestehende User)
alter table public.profiles add column if not exists public_uid uuid;
update public.profiles set public_uid = gen_random_uuid() where public_uid is null;
alter table public.profiles alter column public_uid set default gen_random_uuid();
create unique index if not exists profiles_public_uid_key on public.profiles(public_uid);
do $$
begin
  alter table public.profiles alter column public_uid set not null;
exception when others then null;
end $$;

notify pgrst, 'reload schema';
-- 10) Härtung: geschützte Profil-Spalten nur serverseitig ändern
-- Kritische Spielwerte nicht per direktem Client-Update schreibbar.
revoke update on public.profiles from anon, authenticated;
grant update (username, display_name, bio, avatar_url, banner_url, name_effect, is_public, show_balance, show_stats, updated_at) on public.profiles to authenticated;

create or replace function public.sync_my_game_stats(
  p_level int,
  p_xp bigint,
  p_balance bigint,
  p_invested bigint,
  p_revenue bigint,
  p_best_win bigint,
  p_spins bigint,
  p_playtime_ms bigint
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  cur public.profiles%rowtype;
begin
  if uid is null then
    raise exception 'not_authenticated';
  end if;
  if p_level is null or p_level < 1 or p_level > 9999 then raise exception 'invalid_level'; end if;
  if p_xp is null or p_xp < 0 or p_xp > 9000000000000000 then raise exception 'invalid_xp'; end if;
  if p_balance is null or p_balance < 0 or p_balance > 9000000000000000 then raise exception 'invalid_balance'; end if;
  if p_invested is null or p_invested < 0 or p_invested > 9000000000000000 then raise exception 'invalid_invested'; end if;
  if p_revenue is null or p_revenue < 0 or p_revenue > 9000000000000000 then raise exception 'invalid_revenue'; end if;
  if p_best_win is null or p_best_win < 0 or p_best_win > 9000000000000000 then raise exception 'invalid_best_win'; end if;
  if p_spins is null or p_spins < 0 or p_spins > 9000000000000 then raise exception 'invalid_spins'; end if;
  if p_playtime_ms is null or p_playtime_ms < 0 or p_playtime_ms > 9000000000000000 then raise exception 'invalid_playtime_ms'; end if;

  select * into cur from public.profiles where id = uid for update;
  if not found then
    raise exception 'profile_not_found';
  end if;

  -- Kumulative Werte dürfen nicht sinken (verhindert einfache Manipulation/Zurücksetzen).
  if p_xp < coalesce(cur.xp,0) then raise exception 'xp_cannot_decrease'; end if;
  if p_invested < coalesce(cur.invested,0) then raise exception 'invested_cannot_decrease'; end if;
  if p_revenue < coalesce(cur.revenue,0) then raise exception 'revenue_cannot_decrease'; end if;
  if p_best_win < coalesce(cur.best_win,0) then raise exception 'best_win_cannot_decrease'; end if;
  if p_spins < coalesce(cur.spins,0) then raise exception 'spins_cannot_decrease'; end if;
  if p_playtime_ms < coalesce(cur.playtime_ms,0) then raise exception 'playtime_cannot_decrease'; end if;
  if p_level < coalesce(cur.level,1) then raise exception 'level_cannot_decrease'; end if;

  update public.profiles
  set level = p_level,
      xp = p_xp,
      balance = p_balance,
      invested = p_invested,
      revenue = p_revenue,
      best_win = p_best_win,
      spins = p_spins,
      playtime_ms = p_playtime_ms,
      updated_at = now()
  where id = uid;
end;
$$;

revoke all on function public.sync_my_game_stats(int, bigint, bigint, bigint, bigint, bigint, bigint, bigint) from public;
revoke all on function public.sync_my_game_stats(int, bigint, bigint, bigint, bigint, bigint, bigint, bigint) from anon;
grant execute on function public.sync_my_game_stats(int, bigint, bigint, bigint, bigint, bigint, bigint, bigint) to authenticated;

notify pgrst, 'reload schema';
