-- ════════════════════════════════════════════════════════════════════
-- THE MAGIC LAB — Skills Seer teacher check: results per teacher and topic
--
-- One row per teacher and topic, so that results follow a teacher between
-- devices (teacher-check.html, assets/teacher-check.js).
-- A teacher reads, writes and deletes only their own rows. There is no
-- access for leads, schools, learners or visitors.
-- This is separate from skill_assessments (supabase-skills-seer.sql).
--
-- Safe to re-run. Changes nothing in existing tables.
-- ════════════════════════════════════════════════════════════════════
create table if not exists public.teacher_checks (
  teacher_id  uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  topic_id    text not null check (topic_id ~ '^[a-z0-9-]{1,80}$'),
  data        jsonb not null check (jsonb_typeof(data) = 'object' and length(data::text) <= 8000),
  updated_at  timestamptz not null default now(),
  primary key (teacher_id, topic_id)
);

alter table public.teacher_checks enable row level security;

drop policy if exists teacher_checks_read on public.teacher_checks;
create policy teacher_checks_read on public.teacher_checks for select to authenticated
  using (teacher_id = (select auth.uid()));
drop policy if exists teacher_checks_insert on public.teacher_checks;
create policy teacher_checks_insert on public.teacher_checks for insert to authenticated
  with check (teacher_id = (select auth.uid())
    and exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.role in ('teacher', 'admin')));
drop policy if exists teacher_checks_update on public.teacher_checks;
create policy teacher_checks_update on public.teacher_checks for update to authenticated
  using (teacher_id = (select auth.uid())) with check (teacher_id = (select auth.uid()));
drop policy if exists teacher_checks_delete on public.teacher_checks;
create policy teacher_checks_delete on public.teacher_checks for delete to authenticated
  using (teacher_id = (select auth.uid()));

revoke all on public.teacher_checks from public, anon, authenticated;
grant select, insert, update, delete on public.teacher_checks to authenticated;

drop trigger if exists teacher_checks_touch on public.teacher_checks;
create trigger teacher_checks_touch before update on public.teacher_checks
  for each row execute function public.touch_updated_at();
