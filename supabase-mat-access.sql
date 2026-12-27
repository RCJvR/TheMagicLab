-- ============================================================
-- THE MAGIC LAB — who may use the WRO mat planner, and team logins
-- Run this once in the Supabase SQL editor (Project > SQL Editor > New
-- query), after supabase-profile-role-guard.sql. Safe to re-run.
-- It only adds: no existing table, account or function is changed.
--
-- Each mat (elementary, junior, senior) has its own lock.
--   mat_access  one row per account per mat: this account may open this mat
--   mat_teams   the team logins made on admin.html ("Mat planner")
--   my_mats()   what the planner asks: which mats may I open today?
--
-- Both tables are written ONLY by the mat-teams Edge Function, with the
-- service-role key, after it has checked that the caller is the admin.
-- There is deliberately no INSERT/UPDATE/DELETE policy: nobody can give
-- themselves a mat. Passwords are not stored here or anywhere we can read.
-- ============================================================

create table if not exists public.mat_teams (
  user_id     uuid primary key references public.profiles(id) on delete cascade,
  username    text not null unique,
  team_name   text not null,
  school      text not null,
  full_lab    boolean not null default false,  -- also opens the rest of The Magic Lab (Curro Durbanville)
  active      boolean not null default true,
  created_at  timestamptz not null default now()
);

create table if not exists public.mat_access (
  user_id     uuid not null references public.profiles(id) on delete cascade,
  mat         text not null check (mat in ('elementary', 'junior', 'senior')),
  ends_on     date,                            -- the last day it is open; null = until it is taken away
  created_at  timestamptz not null default now(),
  primary key (user_id, mat)
);

alter table public.mat_teams  enable row level security;
alter table public.mat_access enable row level security;

-- An account may see its own rows and nothing else.
drop policy if exists "Own team row" on public.mat_teams;
create policy "Own team row" on public.mat_teams for select to authenticated using (user_id = (select auth.uid()));
drop policy if exists "Own mats" on public.mat_access;
create policy "Own mats" on public.mat_access for select to authenticated using (user_id = (select auth.uid()));

revoke all on public.mat_teams, public.mat_access from anon, authenticated;
grant select on public.mat_teams, public.mat_access to authenticated;
grant all on public.mat_teams, public.mat_access to service_role;

-- The mats the signed-in account may open today (South African date).
-- The admin opens all three. A team that is switched off opens none.
create or replace function public.my_mats()
returns table (mat text, ends_on date)
language sql stable security definer
set search_path = public
as $$
  select m, null::date
    from unnest(array['elementary', 'junior', 'senior']) as m
   where auth.uid() = '31a201b0-f426-455a-973a-b1862001b748'::uuid   -- same admin as supabase-profile-role-guard.sql
  union all
  select a.mat, a.ends_on
    from mat_access a
    left join mat_teams t on t.user_id = a.user_id
   where a.user_id = auth.uid()
     and auth.uid() <> '31a201b0-f426-455a-973a-b1862001b748'::uuid
     and coalesce(t.active, true)
     and (a.ends_on is null or a.ends_on >= (now() at time zone 'Africa/Johannesburg')::date);
$$;

revoke all on function public.my_mats() from public, anon;
grant execute on function public.my_mats() to authenticated;
