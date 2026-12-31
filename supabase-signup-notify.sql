-- The Magic Lab — email the admin about new accounts
-- Every five minutes the database looks for accounts nobody has been told about, and only then calls
-- the edge function signup-notify, which sends one email. Sign-up itself is not touched: a mail that fails
-- cannot stop anyone from registering, and it is tried again for a week.
-- To stop the emails:  select cron.unschedule('signup-notify');

create extension if not exists pg_net;
create extension if not exists pg_cron;

create table if not exists public.signup_notices (
  profile_id uuid primary key references public.profiles(id) on delete cascade,
  claimed_at timestamptz not null default now(),
  sent_at    timestamptz
);
alter table public.signup_notices enable row level security; -- no policies: only the server reads or writes it
revoke all on public.signup_notices from anon, authenticated;

-- Everyone who is here already counts as told.
insert into public.signup_notices (profile_id, sent_at) select id, now() from public.profiles on conflict do nothing;

-- Accounts that still need an email. Three minutes old, so that the school and grade have been filled in.
create or replace function public._signup_notices_due() returns setof uuid
language sql stable security definer set search_path = public as $$
  select p.id from profiles p left join signup_notices n on n.profile_id = p.id
  where p.created_at between now() - interval '7 days' and now() - interval '3 minutes'
    and (n.profile_id is null or (n.sent_at is null and n.claimed_at < now() - interval '15 minutes'))
  order by p.created_at limit 50 $$;

create or replace function public.claim_signup_notices()
returns table (profile_id uuid, kind text, name text, email text, grade integer, school text, province text, pending boolean)
language sql security definer set search_path = public as $$
  with mine as (
    insert into signup_notices as n (profile_id) select _signup_notices_due()
    on conflict on constraint signup_notices_pkey do update set claimed_at = now()
      where n.sent_at is null and n.claimed_at < now() - interval '15 minutes'
    returning n.profile_id)
  select p.id, case when p.role = 'teacher' or p.teacher_request = 'pending' then 'teacher' else 'signup' end,
         p.display_name, p.email, p.grade, p.school, p.province, p.teacher_request = 'pending'
  from mine join profiles p on p.id = mine.profile_id order by p.created_at $$;

create or replace function public.finish_signup_notices(ids uuid[]) returns void
language sql security definer set search_path = public as $$
  update signup_notices set sent_at = now() where profile_id = any(ids) $$;

revoke execute on function public._signup_notices_due(), public.claim_signup_notices(), public.finish_signup_notices(uuid[]) from public, anon, authenticated;
grant  execute on function public.claim_signup_notices(), public.finish_signup_notices(uuid[]) to service_role;

-- The key below is the site's public key, the same one that is in auth.js.
select cron.schedule('signup-notify', '*/5 * * * *', $cron$
  select net.http_post(
    url := 'https://hrnodxqvyxzhfexkzeji.supabase.co/functions/v1/signup-notify',
    headers := '{"Content-Type":"application/json","Authorization":"Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhybm9keHF2eXh6aGZleGt6ZWppIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk3MDc3NTQsImV4cCI6MjA5NTI4Mzc1NH0.wT1QoZZITE0iMYnievwSEDhiFU1wtV2Y3lmzGDVgzWI"}'::jsonb,
    body := '{}'::jsonb, timeout_milliseconds := 30000)
  where exists (select 1 from public._signup_notices_due())
$cron$);
