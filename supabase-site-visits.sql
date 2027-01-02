-- ============================================================
-- THE MAGIC LAB — site visit counter and the "Visits" tab on admin.html
-- HOW TO RUN: Supabase SQL editor → paste → Run. Safe to re-run.
--
-- What is stored
--  • site_visits: one row per visit. Day and hour (no exact time), where
--    the visitor came from (e.g. instagram), campaign name from the link,
--    phone/tablet/computer, page language, signed in or not, and whether
--    an account was created during the visit.
--  • site_page_views: one row per page opened in a visit, with the active
--    seconds spent on it.
--  Never stored: names, emails, user ids, IP addresses, location, or the
--  part of an address after "?". The visit number is random, lives in
--  sessionStorage and is gone when the tab closes, so a person cannot be
--  followed from one visit to the next. That also means the same person
--  coming back tomorrow is a new visit: this counts visits, not people.
--  Rows are deleted after 13 months.
--
-- SECURITY
--  • RLS is on with no policies and table rights are revoked, so nobody
--    can read or write the tables directly.
--  • The three log_* functions are open to visitors, because visitors are
--    signed out. They only accept well-formed values, they return nothing,
--    and they stop at 300 pages per visit and 50 000 pages per day.
--  • admin_site_stats() has the same hardcoded admin check as
--    admin_trial_funnel().
-- ============================================================

create table if not exists public.site_visits (
  visit      uuid primary key,
  day        date not null,
  hour       smallint not null,
  source     text not null default 'direct',
  campaign   text,
  device     text not null,
  lang       text not null,
  signed_in  boolean not null default false,
  signed_up  boolean not null default false
);
create index if not exists site_visits_day_idx on public.site_visits (day);

create table if not exists public.site_page_views (
  id       bigint generated always as identity primary key,
  view     uuid not null unique,
  visit    uuid not null references public.site_visits (visit) on delete cascade,
  day      date not null,
  path     text not null,
  seconds  integer not null default 0
);
create index if not exists site_page_views_day_idx on public.site_page_views (day);
create index if not exists site_page_views_visit_idx on public.site_page_views (visit);

alter table public.site_visits enable row level security;
alter table public.site_page_views enable row level security;
revoke all on public.site_visits, public.site_page_views from public, anon, authenticated;

-- ── Written by visitors ──────────────────────────────────────

create or replace function public.log_page_view(
  p_visit uuid, p_view uuid, p_path text, p_source text, p_campaign text,
  p_device text, p_lang text, p_signed_in boolean)
returns void
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  t timestamp := now() at time zone 'Africa/Johannesburg';
begin
  if p_visit is null or p_view is null
     or p_path is null or length(p_path) > 200 or p_path !~ '^/[A-Za-z0-9/_.~%-]*$' then
    return;
  end if;
  if (select count(*) from site_page_views where visit = p_visit) >= 300
     or (select count(*) from site_page_views where day = t::date) >= 50000 then
    return;
  end if;

  insert into site_visits (visit, day, hour, source, campaign, device, lang, signed_in)
  values (p_visit, t::date, extract(hour from t)::smallint,
    case when lower(p_source) ~ '^[a-z0-9._-]{1,60}$' then lower(p_source) else 'direct' end,
    case when lower(p_campaign) ~ '^[a-z0-9._-]{1,60}$' then lower(p_campaign) end,
    case when p_device in ('phone', 'tablet', 'computer') then p_device else 'computer' end,
    case when p_lang = 'af' then 'af' else 'en' end,
    coalesce(p_signed_in, false))
  on conflict (visit) do nothing;

  insert into site_page_views (view, visit, day, path)
  values (p_view, p_visit, t::date, p_path)
  on conflict (view) do nothing;

  if random() < 0.005 then
    delete from site_visits where day < t::date - 396;
  end if;
end;
$function$;

create or replace function public.log_page_time(p_view uuid, p_seconds integer)
returns void
language sql
security definer
set search_path to 'public'
as $function$
  update site_page_views
  set seconds = greatest(seconds, least(p_seconds, 7200))
  where view = p_view and p_seconds > 0
    and day >= (now() at time zone 'Africa/Johannesburg')::date - 1;
$function$;

create or replace function public.log_visit_signup(p_visit uuid)
returns void
language sql
security definer
set search_path to 'public'
as $function$
  update site_visits set signed_up = true
  where visit = p_visit
    and day >= (now() at time zone 'Africa/Johannesburg')::date - 1;
$function$;

revoke execute on function public.log_page_view(uuid, uuid, text, text, text, text, text, boolean) from public;
revoke execute on function public.log_page_time(uuid, integer) from public;
revoke execute on function public.log_visit_signup(uuid) from public;
grant execute on function public.log_page_view(uuid, uuid, text, text, text, text, text, boolean) to anon, authenticated;
grant execute on function public.log_page_time(uuid, integer) to anon, authenticated;
grant execute on function public.log_visit_signup(uuid) to anon, authenticated;

-- ── Read by the admin ────────────────────────────────────────
-- p_days: the period, counting today. "prev" is the same length before it.
-- Learner activity uses the same definition as admin_trial_funnel(), plus
-- daily_activity. Sign-ins and streaks only keep their latest date, so the
-- past is a floor.

create or replace function public.admin_site_stats(p_days integer default 30)
returns jsonb
language plpgsql
stable
security definer
set search_path to 'public'
as $function$
declare
  result jsonb;
  n integer := greatest(1, least(coalesce(p_days, 30), 365));
  today date := (now() at time zone 'Africa/Johannesburg')::date;
  d0 date := today - n + 1;
  p0 date := today - 2 * n + 1;
begin
  if auth.uid() is distinct from '31a201b0-f426-455a-973a-b1862001b748'::uuid then
    raise exception 'not authorized';
  end if;

  with cal as (
    select g::date as d from generate_series(d0, today, interval '1 day') g
  ),
  pv as (select * from site_page_views where day >= p0),
  v as (
    select s.*, coalesce(x.pages, 0) as pages, coalesce(x.secs, 0) as secs, x.landing
    from site_visits s
    left join (select visit, count(*) as pages, sum(seconds) as secs,
                 (array_agg(path order by id))[1] as landing
               from pv group by visit) x using (visit)
    where s.day >= p0
  ),
  cur as (select * from v where day >= d0),
  cpv as (
    -- the tool a page belongs to: its folder, or for pages in the root its own
    -- name (model-mage-cad.html counts as model-mage). Site pages have none.
    select pv.*, case
        when k.name ~ '^(|index|account|admin|album|building|covers|dashboard-.*|join|payment-.*|pitch.*|pricing|privacy|reset-password|school-admin|subjects|terms|exam|docs)$' then null
        else regexp_replace(k.name, '^(model-mage|test-tome|skills-seer|notebook|time-turner|timer-talisman)-.*$', '\1') end as tool
    from pv cross join lateral (select regexp_replace(
        case when path ~ '^/[^/]+/' and path !~ '^/tools/' then split_part(path, '/', 2) else regexp_replace(path, '^.*/', '') end,
        '\.html$', '') as name) k
    where day >= d0
  ),
  learners as (select id, created_at from profiles where role = 'student'),
  act as (
    select a.user_id, a.d from (
      select user_id, (created_at at time zone 'Africa/Johannesburg')::date as d from progress_events
      union select user_id, date from daily_activity
      union select user_id, (updated_at at time zone 'Africa/Johannesburg')::date from lesson_results
      union select owner, (updated_at at time zone 'Africa/Johannesburg')::date from notebook_pages
      union select student_id, (coalesce(draft_saved_at, created_at) at time zone 'Africa/Johannesburg')::date from submissions
      union select learner_id, (created_at at time zone 'Africa/Johannesburg')::date from tome_results where learner_id is not null
      union select id, streak_last_date from profiles where streak_last_date is not null
      union select id, (last_sign_in_at at time zone 'Africa/Johannesburg')::date from auth.users where last_sign_in_at is not null
    ) a join learners l on l.id = a.user_id
    where a.d > today - greatest(2 * n, 60) and a.d <= today
  ),
  ev as (
    select e.*, (e.created_at at time zone 'Africa/Johannesburg')::date as d
    from progress_events e join learners l on l.id = e.user_id
    where e.created_at >= (p0::timestamp at time zone 'Africa/Johannesburg')
  ),
  su as (
    select (created_at at time zone 'Africa/Johannesburg')::date as d from profiles
    where created_at >= (p0::timestamp at time zone 'Africa/Johannesburg')
  ),
  per as (select user_id, count(distinct d) as days from act where d >= d0 group by user_id)
  select jsonb_build_object(
    'generated_at', now(),
    'days', n,
    'since', (select min(day) from site_visits),
    'now', jsonb_build_object(
      'visits_today', (select count(*) from cur where day = today),
      'visits', (select count(*) from cur),
      'pages', (select count(*) from cpv),
      'one_page', (select count(*) from cur where pages <= 1),
      'avg_secs', (select round(avg(secs)) from cur),
      'guests', (select count(*) from cur where not signed_in),
      'guest_signups', (select count(*) from cur where signed_up and not signed_in),
      'signups', (select count(*) from su where d >= d0)),
    'prev', jsonb_build_object(
      'visits', (select count(*) from v where day < d0),
      'signups', (select count(*) from su where d < d0)),
    'daily', (select jsonb_agg(jsonb_build_object('d', cal.d,
        'visits', (select count(*) from cur where cur.day = cal.d),
        'pages', (select count(*) from cpv where cpv.day = cal.d),
        'signups', (select count(*) from su where su.d = cal.d),
        'learners', (select count(distinct user_id) from act where act.d = cal.d)) order by cal.d)
      from cal),
    'hours', (select jsonb_agg((select count(*) from cur where cur.hour = h) order by h) from generate_series(0, 23) h),
    'sources', (select coalesce(jsonb_agg(x), '[]'::jsonb) from (
      select source, count(*) as visits, round(avg(pages), 1) as pages, round(avg(secs)) as secs,
        count(*) filter (where signed_up) as signups
      from cur group by source order by 2 desc, 1 limit 12) x),
    'campaigns', (select coalesce(jsonb_agg(x), '[]'::jsonb) from (
      select campaign, source, count(*) as visits, round(avg(pages), 1) as pages, round(avg(secs)) as secs,
        count(*) filter (where signed_up) as signups
      from cur where campaign is not null group by 1, 2 order by 3 desc, 1 limit 20) x),
    'tools', (select coalesce(jsonb_agg(x), '[]'::jsonb) from (
      select tool, count(distinct visit) as visits, count(*) as pages,
        round(sum(seconds)::numeric / count(distinct visit)) as secs
      from cpv where tool is not null group by tool order by 2 desc, 3 desc limit 20) x),
    'pages', (select coalesce(jsonb_agg(x), '[]'::jsonb) from (
      select path, count(*) as views, count(distinct visit) as visits, round(avg(seconds)) as secs
      from cpv group by path order by 2 desc, 1 limit 20) x),
    'landings', (select coalesce(jsonb_agg(x), '[]'::jsonb) from (
      select landing as path, count(*) as visits, count(*) filter (where pages <= 1) as left_at_once,
        count(*) filter (where signed_up) as signups
      from cur where landing is not null group by landing order by 2 desc, 1 limit 10) x),
    'devices', (select coalesce(jsonb_object_agg(device, c), '{}'::jsonb) from (select device, count(*) c from cur group by 1) q),
    'langs', (select coalesce(jsonb_object_agg(lang, c), '{}'::jsonb) from (select lang, count(*) c from cur group by 1) q),
    'learners', jsonb_build_object(
      'total', (select count(*) from learners),
      'today', (select count(distinct user_id) from act where d = today),
      'week', (select count(distinct user_id) from act where d > today - 7),
      'month', (select count(distinct user_id) from act where d > today - 30),
      'active', (select count(*) from per),
      'active_prev', (select count(distinct user_id) from act where d >= p0 and d < d0),
      'repeat', (select count(*) from per where days >= 2),
      'last_week', (select count(distinct user_id) from act where d > today - 14 and d <= today - 7),
      'kept', (select count(distinct a.user_id) from act a where a.d > today - 14 and a.d <= today - 7
                and exists (select 1 from act b where b.user_id = a.user_id and b.d > today - 7)),
      'lessons', (select count(*) from ev where d >= d0 and event_type::text = 'lesson_complete'),
      'lessons_prev', (select count(*) from ev where d < d0 and event_type::text = 'lesson_complete'),
      'right', (select count(*) from ev where d >= d0 and event_type::text = 'quiz_correct'),
      'wrong', (select count(*) from ev where d >= d0 and event_type::text = 'quiz_wrong'),
      'runs', (select count(*) from ev where d >= d0 and event_type::text in ('code_run', 'program_run'))),
    'learner_tools', (select coalesce(jsonb_agg(x), '[]'::jsonb) from (
      select tool, count(distinct user_id) as learners, count(*) as actions,
        count(*) filter (where event_type::text = 'lesson_complete') as lessons
      from ev where d >= d0 and tool is not null and tool <> 'platform' and event_type::text <> 'xp_earned'
      group by tool order by 2 desc, 3 desc limit 20) x)
  ) into result;
  return result;
end;
$function$;

revoke execute on function public.admin_site_stats(integer) from public, anon;
grant execute on function public.admin_site_stats(integer) to authenticated;
