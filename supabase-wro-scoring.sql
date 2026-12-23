-- ============================================================
-- THE MAGIC LAB — WRO scoring (wro-judging/)
-- Shared scoring for a competition day: many judges' tablets, one event,
-- a public results page.
-- Run AFTER supabase-profile-role-guard.sql. HOW TO RUN: Supabase SQL
-- editor → paste → Run. Safe to re-run.
--
--  • wro_events   one competition (a regional, the nationals).
--  • wro_teams    its teams, per age group. Team names only: no learners' names.
--  • wro_runs     one row per team per round: the current score sheet.
--  • wro_run_log  every version of every sheet ever saved, for disputes.
--
-- Security notes
--  • Nobody has direct access to these tables. Everything goes through the
--    wro_* functions below.
--  • Organisers are signed-in teachers or admins, and see only their own events.
--  • Judges have no account: the event's judge code lets them read its teams
--    and save score sheets, nothing else. The organiser can change the code or
--    close the event, and either stops further scoring.
--  • The public sees team names, points and times of events the organiser has
--    published. Never the judge code, judges' names or the filled-in sheets.
-- ============================================================

create table if not exists public.wro_events (
  id          uuid primary key default gen_random_uuid(),
  owner_id    uuid not null references public.profiles(id) on delete cascade,
  name        text not null check (char_length(btrim(name)) between 1 and 120),
  event_date  date,
  season      text not null check (season ~ '^\d{4}$'),
  rounds      smallint not null default 2 check (rounds between 1 and 6),
  judge_code  text not null unique,
  published   boolean not null default false,
  closed      boolean not null default false,
  created_at  timestamptz not null default now()
);
create index if not exists wro_events_owner_idx on public.wro_events (owner_id);

create table if not exists public.wro_teams (
  id        uuid primary key,
  event_id  uuid not null references public.wro_events(id) on delete cascade,
  category  text not null check (category in ('elementary', 'junior', 'senior')),
  no        integer not null check (no between 1 and 9999),
  name      text not null check (char_length(btrim(name)) between 1 and 80),
  unique (event_id, category, no) deferrable initially deferred
);

create table if not exists public.wro_runs (
  team_id      uuid not null references public.wro_teams(id) on delete cascade,
  round        smallint not null check (round between 1 and 6),
  outcome      text not null check (outcome in ('scored', 'absent', 'disqualified', 'void')),
  answers      jsonb not null default '{}'::jsonb check (pg_column_size(answers) < 20000),
  points       integer not null check (points between 0 and 5000),
  time_ms      integer not null check (time_ms between 0 and 600000),
  judge        text not null check (char_length(btrim(judge)) between 1 and 60),
  save_id      uuid not null,        -- lets a tablet safely re-send after losing signal
  version      integer not null default 1,
  updated_at   timestamptz not null default now(),
  primary key (team_id, round)
);

create table if not exists public.wro_run_log (
  id        bigint generated always as identity primary key,
  team_id   uuid not null references public.wro_teams(id) on delete cascade,
  round     smallint not null,
  run       jsonb not null,
  saved_at  timestamptz not null default now()
);
create index if not exists wro_run_log_team_idx on public.wro_run_log (team_id, round);

alter table public.wro_events  enable row level security;
alter table public.wro_teams   enable row level security;
alter table public.wro_runs    enable row level security;
alter table public.wro_run_log enable row level security;
revoke all on public.wro_events, public.wro_teams, public.wro_runs, public.wro_run_log from anon, authenticated;


-- ── helpers (not callable from the browser) ─────────────────
-- 8 characters from 32 (no 0/O/1/I), 40 random bits.
create or replace function public.wro_new_code()
returns text language sql volatile set search_path = public as $$
  select string_agg(substr('ABCDEFGHJKLMNPQRSTUVWXYZ23456789', get_byte(b, i) % 32 + 1, 1), '' order by i)
  from (select uuid_send(gen_random_uuid()) as b) r, unnest(array[0,1,2,3,4,5,10,11]) i;
$$;

create or replace function public.wro_is_organiser()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = (select auth.uid()) and role in ('teacher', 'admin'));
$$;

create or replace function public.wro_run_json(r public.wro_runs)
returns jsonb language sql stable set search_path = public as $$
  select jsonb_build_object('team_id', r.team_id, 'round', r.round, 'outcome', r.outcome, 'answers', r.answers,
    'points', r.points, 'time_ms', r.time_ms, 'judge', r.judge, 'save_id', r.save_id,
    'version', r.version, 'updated_at', r.updated_at);
$$;

create or replace function public.wro_teams_json(p_event uuid)
returns jsonb language sql stable set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', id, 'category', category, 'no', no, 'name', name)
                            order by category, no), '[]'::jsonb)
  from wro_teams where event_id = p_event;
$$;


-- ── organiser ───────────────────────────────────────────────
create or replace function public.wro_my_events()
returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  if not wro_is_organiser() then raise exception 'not_organiser'; end if;
  return (select coalesce(jsonb_agg(jsonb_build_object(
      'id', e.id, 'name', e.name, 'date', e.event_date, 'season', e.season, 'rounds', e.rounds,
      'judge_code', e.judge_code, 'published', e.published, 'closed', e.closed,
      'teams', wro_teams_json(e.id),
      'runs', (select count(*) from wro_runs r join wro_teams t on t.id = r.team_id
               where t.event_id = e.id and r.outcome <> 'void')
    ) order by e.event_date desc nulls first, e.created_at desc), '[]'::jsonb)
    from wro_events e where e.owner_id = (select auth.uid()));
end $$;

create or replace function public.wro_create_event(p_name text, p_date date, p_season text, p_rounds int)
returns uuid language plpgsql security definer set search_path = public as $$
declare v_id uuid;
begin
  if not wro_is_organiser() then raise exception 'not_organiser'; end if;
  insert into wro_events (owner_id, name, event_date, season, rounds, judge_code)
  values ((select auth.uid()), btrim(p_name), p_date, p_season, p_rounds, wro_new_code())
  returning id into v_id;
  return v_id;
end $$;

-- p: any of name, date, rounds, published, closed, new_code:true
create or replace function public.wro_update_event(p_id uuid, p jsonb)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not wro_is_organiser() then raise exception 'not_organiser'; end if;
  if p ? 'rounds' and exists (select 1 from wro_runs r join wro_teams t on t.id = r.team_id
       where t.event_id = p_id and r.outcome <> 'void' and r.round > (p->>'rounds')::int) then
    raise exception 'round_has_scores';
  end if;
  update wro_events set
    name       = coalesce(btrim(p->>'name'), name),
    event_date = case when p ? 'date' then nullif(p->>'date', '')::date else event_date end,
    rounds     = coalesce((p->>'rounds')::smallint, rounds),
    published  = coalesce((p->>'published')::boolean, published),
    closed     = coalesce((p->>'closed')::boolean, closed),
    judge_code = case when (p->>'new_code')::boolean then wro_new_code() else judge_code end
  where id = p_id and owner_id = (select auth.uid());
  if not found then raise exception 'no_event'; end if;
end $$;

-- Replaces one age group's team list. Teams keep their id, so renaming or
-- renumbering keeps their scores; a team with scores can't be removed.
create or replace function public.wro_save_teams(p_id uuid, p_category text, p_teams jsonb)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not wro_is_organiser() then raise exception 'not_organiser'; end if;
  perform 1 from wro_events where id = p_id and owner_id = (select auth.uid()) for update;
  if not found then raise exception 'no_event'; end if;
  if jsonb_typeof(p_teams) <> 'array' or jsonb_array_length(p_teams) > 300 then raise exception 'bad_teams'; end if;
  if exists (select 1 from wro_teams t join wro_runs r on r.team_id = t.id
             where t.event_id = p_id and t.category = p_category and r.outcome <> 'void'
               and not exists (select 1 from jsonb_array_elements(p_teams) x where (x->>'id')::uuid = t.id)) then
    raise exception 'team_has_scores';
  end if;
  delete from wro_teams t where t.event_id = p_id and t.category = p_category
    and not exists (select 1 from jsonb_array_elements(p_teams) x where (x->>'id')::uuid = t.id);
  -- An id that belongs to another event or age group is left alone, never taken over.
  insert into wro_teams (id, event_id, category, no, name)
  select (x->>'id')::uuid, p_id, p_category, (x->>'no')::int, btrim(x->>'name') from jsonb_array_elements(p_teams) x
  on conflict (id) do update set no = excluded.no, name = excluded.name
    where wro_teams.event_id = p_id and wro_teams.category = p_category;
end $$;

create or replace function public.wro_delete_event(p_id uuid)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not wro_is_organiser() then raise exception 'not_organiser'; end if;
  delete from wro_events where id = p_id and owner_id = (select auth.uid());
  if not found then raise exception 'no_event'; end if;
end $$;

-- Every version of one team's sheets, newest first.
create or replace function public.wro_run_history(p_id uuid)
returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  if not wro_is_organiser() or not exists (select 1 from wro_events where id = p_id and owner_id = (select auth.uid())) then
    raise exception 'no_event';
  end if;
  return (select coalesce(jsonb_agg(jsonb_build_object('team_id', l.team_id, 'round', l.round, 'run', l.run, 'saved_at', l.saved_at)
                                    order by l.id desc), '[]'::jsonb)
          from wro_run_log l join wro_teams t on t.id = l.team_id where t.event_id = p_id);
end $$;


-- ── judges (by code) ────────────────────────────────────────
create or replace function public.wro_judge_open(p_code text)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare e wro_events;
begin
  select * into e from wro_events where judge_code = upper(regexp_replace(p_code, '[^A-Za-z0-9]', '', 'g'));
  if not found then raise exception 'bad_code'; end if;
  return jsonb_build_object(
    'event', jsonb_build_object('id', e.id, 'name', e.name, 'date', e.event_date, 'season', e.season,
                                'rounds', e.rounds, 'closed', e.closed, 'published', e.published),
    'teams', wro_teams_json(e.id),
    'runs', (select coalesce(jsonb_agg(wro_run_json(r)), '[]'::jsonb)
             from wro_runs r join wro_teams t on t.id = r.team_id where t.event_id = e.id));
end $$;

-- Saves one sheet. p_run.version is the version the judge was looking at (0 =
-- none). If someone else has saved since, nothing changes and the newer sheet
-- comes back, so one judge can't silently overwrite another.
create or replace function public.wro_judge_save(p_code text, p_run jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare e wro_events; cur wro_runs; v_team uuid := (p_run->>'team_id')::uuid; v_round int := (p_run->>'round')::int;
begin
  select * into e from wro_events where judge_code = upper(regexp_replace(p_code, '[^A-Za-z0-9]', '', 'g')) for share;
  if not found then raise exception 'bad_code'; end if;
  -- Locks the team so two tablets can't both create its first sheet.
  perform 1 from wro_teams where id = v_team and event_id = e.id for update;
  if not found then raise exception 'no_team'; end if;
  select * into cur from wro_runs where team_id = v_team and round = v_round;
  if cur.save_id = (p_run->>'save_id')::uuid then
    return jsonb_build_object('ok', true, 'run', wro_run_json(cur));  -- a re-send of what we already have
  end if;
  if e.closed then raise exception 'event_closed'; end if;
  if v_round is null or v_round not between 1 and e.rounds then raise exception 'bad_round'; end if;
  if coalesce(cur.version, 0) <> coalesce((p_run->>'version')::int, 0) then
    return jsonb_build_object('ok', false, 'run', case when cur.team_id is null then null else wro_run_json(cur) end);
  end if;
  insert into wro_runs (team_id, round, outcome, answers, points, time_ms, judge, save_id)
  values (v_team, v_round, p_run->>'outcome', coalesce(p_run->'answers', '{}'::jsonb), (p_run->>'points')::int,
          (p_run->>'time_ms')::int, btrim(p_run->>'judge'), (p_run->>'save_id')::uuid)
  on conflict (team_id, round) do update set
    outcome = excluded.outcome, answers = excluded.answers, points = excluded.points, time_ms = excluded.time_ms,
    judge = excluded.judge, save_id = excluded.save_id, version = wro_runs.version + 1, updated_at = now()
  returning * into cur;
  insert into wro_run_log (team_id, round, run) values (v_team, v_round, wro_run_json(cur));
  return jsonb_build_object('ok', true, 'run', wro_run_json(cur));
end $$;


-- ── public results ──────────────────────────────────────────
create or replace function public.wro_public_events()
returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', id, 'name', name, 'date', event_date, 'season', season, 'closed', closed)
                            order by event_date desc nulls last), '[]'::jsonb)
  from (select * from wro_events where published order by event_date desc nulls last limit 50) e;
$$;

create or replace function public.wro_results(p_id uuid)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare e wro_events;
begin
  select * into e from wro_events where id = p_id and (published or owner_id = (select auth.uid()));
  if not found then return null; end if;
  return jsonb_build_object(
    'event', jsonb_build_object('id', e.id, 'name', e.name, 'date', e.event_date, 'season', e.season,
                                'rounds', e.rounds, 'closed', e.closed, 'published', e.published),
    'teams', wro_teams_json(e.id),
    'runs', (select coalesce(jsonb_agg(jsonb_build_object('team_id', r.team_id, 'round', r.round, 'outcome', r.outcome,
                                                          'points', r.points, 'time_ms', r.time_ms)), '[]'::jsonb)
             from wro_runs r join wro_teams t on t.id = r.team_id where t.event_id = e.id and r.outcome <> 'void'));
end $$;


-- ── who may call what ───────────────────────────────────────
revoke execute on function public.wro_new_code(), public.wro_is_organiser(), public.wro_run_json(public.wro_runs),
  public.wro_teams_json(uuid) from public, anon, authenticated;
revoke execute on function public.wro_my_events(), public.wro_create_event(text, date, text, int),
  public.wro_update_event(uuid, jsonb), public.wro_save_teams(uuid, text, jsonb), public.wro_delete_event(uuid),
  public.wro_run_history(uuid) from public, anon;
grant execute on function public.wro_my_events(), public.wro_create_event(text, date, text, int),
  public.wro_update_event(uuid, jsonb), public.wro_save_teams(uuid, text, jsonb), public.wro_delete_event(uuid),
  public.wro_run_history(uuid) to authenticated;
revoke execute on function public.wro_judge_open(text), public.wro_judge_save(text, jsonb),
  public.wro_public_events(), public.wro_results(uuid) from public;
grant execute on function public.wro_judge_open(text), public.wro_judge_save(text, jsonb),
  public.wro_public_events(), public.wro_results(uuid) to anon, authenticated;
