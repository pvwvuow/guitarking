-- GuitarKing writer panel — Supabase schema (run once in SQL editor)
-- Auth: Supabase Auth (email/password). profiles.id = auth.users.id.
-- Roles: user -> (writer_requests approved by admin) -> writer; admin set manually.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null default '',
  email text not null default '',
  role text not null default 'user' check (role in ('user','writer','admin')),
  points int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.writer_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  note text not null default '',
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  decided_at timestamptz,
  decided_by uuid references public.profiles(id)
);

create table if not exists public.chord_proposals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  song_slug text not null,
  field text not null default 'chord' check (field in ('chord','lyric','key','tempo','other')),
  current text not null default '',
  proposed text not null,           -- text fix, or full sections JSON from the sheet editor
  reason text not null default '',
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  points_awarded int not null default 0,
  created_at timestamptz not null default now(),
  decided_at timestamptz,
  decided_by uuid references public.profiles(id)
);

create table if not exists public.points_ledger (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  proposal_id uuid references public.chord_proposals(id) on delete set null,
  points int not null,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin() returns boolean
language sql security definer stable as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;
create or replace function public.is_writer() returns boolean
language sql security definer stable as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role in ('writer','admin'));
$$;

alter table public.profiles enable row level security;
alter table public.writer_requests enable row level security;
alter table public.chord_proposals enable row level security;
alter table public.points_ledger enable row level security;

-- profiles: public read (leaderboard), own insert/update without role/points escalation
create policy "profiles read" on public.profiles for select using (true);
create policy "profiles insert own" on public.profiles for insert
  with check (id = auth.uid() and role = 'user' and points = 0);
create policy "profiles update own name" on public.profiles for update
  using (id = auth.uid()) with check (id = auth.uid());
create policy "profiles admin all" on public.profiles for all
  using (public.is_admin()) with check (public.is_admin());

-- writer requests: own create/read, admin decides
create policy "requests insert own" on public.writer_requests for insert
  with check (user_id = auth.uid() and status = 'pending');
create policy "requests read own or admin" on public.writer_requests for select
  using (user_id = auth.uid() or public.is_admin());
create policy "requests admin decide" on public.writer_requests for update
  using (public.is_admin()) with check (public.is_admin());

-- proposals: writers create, own/admin read, admin decides
create policy "proposals insert writer" on public.chord_proposals for insert
  with check (user_id = auth.uid() and public.is_writer() and status = 'pending');
create policy "proposals read own or admin" on public.chord_proposals for select
  using (user_id = auth.uid() or public.is_admin());
create policy "proposals admin decide" on public.chord_proposals for update
  using (public.is_admin()) with check (public.is_admin());

create policy "ledger read own or admin" on public.points_ledger for select
  using (user_id = auth.uid() or public.is_admin());

-- approving a request grants the writer role
create or replace function public.grant_writer_on_approval() returns trigger
language plpgsql security definer as $$
begin
  if new.status = 'approved' and old.status = 'pending' then
    update public.profiles set role = 'writer'
     where id = new.user_id and role = 'user';
    new.decided_at = now();
  elsif new.status = 'rejected' and old.status = 'pending' then
    new.decided_at = now();
  end if;
  return new;
end $$;
drop trigger if exists writer_request_decided on public.writer_requests;
create trigger writer_request_decided before update on public.writer_requests
  for each row execute function public.grant_writer_on_approval();

-- approving a proposal awards 10 points exactly once
create or replace function public.award_points_on_approval() returns trigger
language plpgsql security definer as $$
begin
  if new.status = 'approved' and old.status = 'pending' then
    new.points_awarded = 10;
    new.decided_at = now();
    insert into public.points_ledger (user_id, proposal_id, points)
      values (new.user_id, new.id, 10);
    update public.profiles set points = points + 10 where id = new.user_id;
  elsif new.status = 'rejected' and old.status = 'pending' then
    new.decided_at = now();
  end if;
  return new;
end $$;
drop trigger if exists proposal_decided on public.chord_proposals;
create trigger proposal_decided before update on public.chord_proposals
  for each row execute function public.award_points_on_approval();

-- make Mohammad admin after first sign-up (replace email):
-- update public.profiles set role = 'admin' where email = 'OWNER_EMAIL';
