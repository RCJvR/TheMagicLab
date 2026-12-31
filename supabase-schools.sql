-- Schools and school admins. Four levels: learner, teacher, school admin, site administrator.
--
-- A school admin reaches a school ONLY through the functions below. None of them returns a mark, an answer or a
-- learner's work, and no table got a new read rule for school admins. A class carries its marks with it, so a
-- school admin can never move a class to themselves.
-- Safe to run again.

create table if not exists public.schools (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 2 and 100),
  created_at timestamptz not null default now()
);
create unique index if not exists schools_name_key on public.schools (lower(btrim(name)));

create table if not exists public.school_admins (
  school_id uuid not null references public.schools(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  added_at timestamptz not null default now(),
  primary key (school_id, user_id)
);
create index if not exists school_admins_user on public.school_admins (user_id);

-- One school per teacher.
create table if not exists public.school_staff (
  teacher_id uuid primary key references public.profiles(id) on delete cascade,
  school_id uuid not null references public.schools(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'confirmed')),
  asked_at timestamptz not null default now(),
  confirmed_at timestamptz
);
create index if not exists school_staff_school on public.school_staff (school_id);

-- Who did what. Names are looked up when it is read, so a deleted account leaves no name behind.
create table if not exists public.school_log (
  id bigint generated always as identity primary key,
  school_id uuid not null references public.schools(id) on delete cascade,
  at timestamptz not null default now(),
  actor uuid references public.profiles(id) on delete set null,
  action text not null,
  person uuid references public.profiles(id) on delete set null,
  other uuid references public.profiles(id) on delete set null,
  class_name text
);
create index if not exists school_log_school on public.school_log (school_id, id desc);
create index if not exists school_log_actor on public.school_log (actor);
create index if not exists school_log_person on public.school_log (person);
create index if not exists school_log_other on public.school_log (other);

alter table public.classes add column if not exists school_id uuid references public.schools(id);
create index if not exists classes_school on public.classes (school_id);

-- No policies on purpose: nobody reads or writes these tables directly.
alter table public.schools enable row level security;
alter table public.school_admins enable row level security;
alter table public.school_staff enable row level security;
alter table public.school_log enable row level security;
revoke all on public.schools, public.school_admins, public.school_staff, public.school_log from anon, authenticated;

/* ── helpers, not callable from the site ───────────────────────────── */
create or replace function public._is_site_admin() returns boolean language sql stable set search_path to 'public' as $$
  select auth.uid() is not distinct from '31a201b0-f426-455a-973a-b1862001b748'::uuid $$;

create or replace function public._need_school_admin(p_school uuid) returns void language plpgsql stable security definer set search_path to 'public' as $$
begin
  if auth.uid() is null or not (public._is_site_admin()
     or exists (select 1 from school_admins where school_id = p_school and user_id = auth.uid())) then
    raise exception 'not authorized' using errcode = '42501'; end if;
  if not exists (select 1 from schools where id = p_school) then raise exception 'no such school'; end if;
end $$;

create or replace function public._teaches_at(p_user uuid, p_school uuid) returns boolean language sql stable security definer set search_path to 'public' as $$
  select exists (select 1 from school_staff s join profiles p on p.id = s.teacher_id
                 where s.teacher_id = p_user and s.school_id = p_school and s.status = 'confirmed' and p.role = 'teacher') $$;

create or replace function public._school_note(p_school uuid, p_action text, p_person uuid default null, p_class text default null, p_other uuid default null)
returns void language sql security definer set search_path to 'public' as $$
  insert into school_log (school_id, actor, action, person, class_name, other) values (p_school, auth.uid(), p_action, p_person, p_class, p_other) $$;

-- Confirm a teacher: their account, their place at the school and their classes.
create or replace function public._school_confirm(p_school uuid, p_teacher uuid) returns void language plpgsql security definer set search_path to 'public' as $$
begin
  insert into school_staff (teacher_id, school_id, status, confirmed_at) values (p_teacher, p_school, 'confirmed', now())
    on conflict (teacher_id) do update set school_id = excluded.school_id, status = 'confirmed', confirmed_at = now();
  perform set_config('magiclab.admin_override', 'on', true);
  update profiles set role = 'teacher', teacher_request = 'approved' where id = p_teacher and role <> 'teacher';
  update classes set school_id = p_school where teacher_id = p_teacher and school_id is distinct from p_school;
  perform set_config('magiclab.admin_override', 'off', true);
end $$;

-- A class belongs to the confirmed school of the teacher who makes it; nobody can change that from the site.
create or replace function public._class_school_guard() returns trigger language plpgsql security definer set search_path to 'public' as $$
begin
  if tg_op = 'INSERT' then
    new.school_id := (select school_id from school_staff where teacher_id = new.teacher_id and status = 'confirmed');
  elsif new.school_id is distinct from old.school_id and coalesce(current_setting('magiclab.admin_override', true), '') <> 'on' then
    new.school_id := old.school_id;
  end if;
  return new;
end $$;
drop trigger if exists trg_class_school_guard on public.classes;
create trigger trg_class_school_guard before insert or update on public.classes for each row execute function public._class_school_guard();

/* ── everyone ──────────────────────────────────────────────────────── */
create or replace function public.my_school() returns json language sql stable security definer set search_path to 'public' as $$
  select json_build_object(
    'site_admin', _is_site_admin(),
    'admin_of', coalesce((select json_agg(json_build_object('id', s.id, 'name', s.name) order by s.name)
       from schools s where auth.uid() is not null and (_is_site_admin() or exists (select 1 from school_admins a where a.school_id = s.id and a.user_id = auth.uid()))), '[]'::json),
    'staff', (select json_build_object('id', s.id, 'name', s.name, 'status', t.status) from school_staff t join schools s on s.id = t.school_id where t.teacher_id = auth.uid()),
    'can_ask', exists (select 1 from profiles where id = auth.uid() and (role = 'teacher' or teacher_request = 'pending'))) $$;

create or replace function public.list_schools() returns json language plpgsql stable security definer set search_path to 'public' as $$
begin
  if not exists (select 1 from profiles where id = auth.uid() and (role = 'teacher' or teacher_request = 'pending')) then
    raise exception 'not authorized' using errcode = '42501'; end if;
  return coalesce((select json_agg(json_build_object('id', id, 'name', name) order by name) from schools), '[]'::json);
end $$;

create or replace function public.school_ask(p_school uuid) returns void language plpgsql security definer set search_path to 'public' as $$
begin
  if not exists (select 1 from profiles where id = auth.uid() and (role = 'teacher' or teacher_request = 'pending')) then
    raise exception 'not authorized' using errcode = '42501'; end if;
  if not exists (select 1 from schools where id = p_school) then raise exception 'no such school'; end if;
  insert into school_staff (teacher_id, school_id) values (auth.uid(), p_school)
    on conflict (teacher_id) do update set school_id = excluded.school_id, asked_at = now() where school_staff.status = 'pending';
  if not found then raise exception 'already confirmed'; end if;
end $$;

create or replace function public.school_ask_cancel() returns void language sql security definer set search_path to 'public' as $$
  delete from school_staff where teacher_id = auth.uid() and status = 'pending' $$;

/* ── school admin ──────────────────────────────────────────────────── */
create or replace function public.school_overview(p_school uuid) returns json language plpgsql stable security definer set search_path to 'public' as $$
begin
  perform _need_school_admin(p_school);
  return json_build_object(
    'id', p_school, 'name', (select name from schools where id = p_school), 'me', auth.uid(), 'site_admin', _is_site_admin(),
    'admins', coalesce((select json_agg(p.display_name order by p.display_name) from school_admins a join profiles p on p.id = a.user_id where a.school_id = p_school), '[]'::json),
    'teachers', coalesce((select json_agg(json_build_object('id', p.id, 'name', p.display_name, 'email', u.email, 'subjects', p.subjects, 'status', t.status,
         'teacher', p.role = 'teacher', 'grade', case when p.role = 'teacher' then null else p.grade end, 'asked_at', t.asked_at,
         'classes', (select count(*) from classes c where c.teacher_id = p.id and c.school_id = p_school)) order by p.display_name)
       from school_staff t join profiles p on p.id = t.teacher_id join auth.users u on u.id = p.id where t.school_id = p_school), '[]'::json),
    'classes', coalesce((select json_agg(json_build_object('id', c.id, 'name', c.name, 'grade', c.grade, 'subject', c.subject, 'active', c.active, 'teacher_id', c.teacher_id, 'teacher', p.display_name,
         'learners', (select count(*) from class_roster r where r.class_id = c.id and r.active)
                   + (select count(*) from class_members m where m.class_id = c.id and not exists (select 1 from class_roster r where r.class_id = c.id and r.student_id = m.student_id and r.active)),
         'co', coalesce((select json_agg(json_build_object('id', q.id, 'name', q.display_name, 'here', _teaches_at(q.id, p_school)) order by q.display_name)
              from class_teachers x join profiles q on q.id = x.teacher_id where x.class_id = c.id), '[]'::json)) order by c.grade nulls last, c.name)
       from classes c join profiles p on p.id = c.teacher_id where c.school_id = p_school), '[]'::json));
end $$;

create or replace function public.school_class_list(p_school uuid, p_class uuid) returns json language plpgsql stable security definer set search_path to 'public' as $$
begin
  perform _need_school_admin(p_school);
  if not exists (select 1 from classes where id = p_class and school_id = p_school) then raise exception 'not authorized' using errcode = '42501'; end if;
  return coalesce((select json_agg(json_build_object('roster', roster, 'student', student, 'name', name, 'number', num) order by lower(name)) from (
    select r.id roster, r.student_id student, r.display_name name, r.admission_no num from class_roster r where r.class_id = p_class and r.active
    union all
    select null, m.student_id, p.display_name, null from class_members m join profiles p on p.id = m.student_id
     where m.class_id = p_class and not exists (select 1 from class_roster r where r.class_id = p_class and r.student_id = m.student_id and r.active)) x), '[]'::json);
end $$;

create or replace function public.school_history(p_school uuid) returns json language plpgsql stable security definer set search_path to 'public' as $$
begin
  perform _need_school_admin(p_school);
  return coalesce((select json_agg(x) from (
    select l.at, l.action, a.display_name actor, p.display_name person, o.display_name other, l.class_name
      from school_log l left join profiles a on a.id = l.actor left join profiles p on p.id = l.person left join profiles o on o.id = l.other
     where l.school_id = p_school order by l.id desc limit 200) x), '[]'::json);
end $$;

create or replace function public.school_decide(p_school uuid, p_teacher uuid, p_ok boolean) returns void language plpgsql security definer set search_path to 'public' as $$
begin
  perform _need_school_admin(p_school);
  if p_teacher = auth.uid() and not _is_site_admin() then raise exception 'not for yourself'; end if;
  perform 1 from school_staff where teacher_id = p_teacher and school_id = p_school and status = 'pending' for update;
  if not found then raise exception 'no such request'; end if;
  if p_ok then
    if not exists (select 1 from profiles where id = p_teacher and (role = 'teacher' or teacher_request = 'pending')) then raise exception 'no such request'; end if;
    perform _school_confirm(p_school, p_teacher);
    perform _school_note(p_school, 'teacher_confirmed', p_teacher);
  else
    delete from school_staff where teacher_id = p_teacher;
    perform _school_note(p_school, 'teacher_declined', p_teacher);
  end if;
end $$;

-- p_release (site administrator only): the teacher takes the classes along, for somebody who joined the wrong school.
create or replace function public.school_remove_teacher(p_school uuid, p_teacher uuid, p_release boolean default false) returns void language plpgsql security definer set search_path to 'public' as $$
begin
  perform _need_school_admin(p_school);
  perform 1 from school_staff where teacher_id = p_teacher and school_id = p_school and status = 'confirmed' for update;
  if not found then raise exception 'no such teacher'; end if;
  if p_release and _is_site_admin() then
    perform set_config('magiclab.admin_override', 'on', true);
    update classes set school_id = null where teacher_id = p_teacher and school_id = p_school;
    perform set_config('magiclab.admin_override', 'off', true);
  elsif exists (select 1 from classes where teacher_id = p_teacher and school_id = p_school) then
    raise exception 'has classes';
  end if;
  delete from class_teachers t using classes c where c.id = t.class_id and c.school_id = p_school and t.teacher_id = p_teacher;
  delete from school_staff where teacher_id = p_teacher;
  perform _school_note(p_school, 'teacher_removed', p_teacher);
end $$;

create or replace function public.school_move_class(p_school uuid, p_class uuid, p_to uuid) returns void language plpgsql security definer set search_path to 'public' as $$
declare c classes;
begin
  perform _need_school_admin(p_school);
  select * into c from classes where id = p_class and school_id = p_school for update;
  if c.id is null then raise exception 'not authorized' using errcode = '42501'; end if;
  if p_to = auth.uid() and not _is_site_admin() then raise exception 'not for yourself'; end if;   -- marks go with the class
  if p_to = c.teacher_id then raise exception 'already their class'; end if;
  if not _teaches_at(p_to, p_school) then raise exception 'not a teacher here'; end if;
  update classes set teacher_id = p_to where id = p_class;
  update assignments set teacher_id = p_to where class_id = p_class and teacher_id = c.teacher_id;
  update help_threads set teacher_id = p_to where class_id = p_class and teacher_id = c.teacher_id;
  delete from class_teachers where class_id = p_class and teacher_id = p_to;
  delete from class_teacher_invites where class_id = p_class;
  perform _school_note(p_school, 'class_moved', c.teacher_id, c.name, p_to);
end $$;

create or replace function public.school_remove_co_teacher(p_school uuid, p_class uuid, p_teacher uuid) returns void language plpgsql security definer set search_path to 'public' as $$
declare n text;
begin
  perform _need_school_admin(p_school);
  select name into n from classes where id = p_class and school_id = p_school;
  if n is null then raise exception 'not authorized' using errcode = '42501'; end if;
  delete from class_teachers where class_id = p_class and teacher_id = p_teacher;
  if found then perform _school_note(p_school, 'co_teacher_removed', p_teacher, n); end if;
end $$;

-- Off the class list. Marks stay in the class for its teacher. p_all: out of every class of this school.
create or replace function public.school_remove_learner(p_school uuid, p_class uuid, p_roster uuid, p_student uuid, p_all boolean default false) returns int language plpgsql security definer set search_path to 'public' as $$
declare c record; s uuid; n int := 0;
begin
  perform _need_school_admin(p_school);
  if not exists (select 1 from classes where id = p_class and school_id = p_school) then raise exception 'not authorized' using errcode = '42501'; end if;
  if p_roster is not null then
    select student_id into s from class_roster where id = p_roster and class_id = p_class;
    if not found then raise exception 'no such learner'; end if;
    update class_roster set active = false where id = p_roster;
  else
    select student_id into s from class_members where class_id = p_class and student_id = p_student;
    if not found then raise exception 'no such learner'; end if;
  end if;
  for c in select id, name from classes where school_id = p_school and (id = p_class or (p_all and s is not null)) loop
    if s is not null then
      delete from class_members where class_id = c.id and student_id = s;
      if not found and c.id <> p_class then continue; end if;
    end if;
    n := n + 1;
    perform _school_note(p_school, 'learner_removed', s, c.name);
  end loop;
  return n;
end $$;

/* ── site administrator ────────────────────────────────────────────── */
create or replace function public.site_schools() returns json language plpgsql stable security definer set search_path to 'public' as $$
begin
  if not _is_site_admin() then raise exception 'not authorized' using errcode = '42501'; end if;
  return coalesce((select json_agg(json_build_object('id', s.id, 'name', s.name,
      'admins', coalesce((select json_agg(json_build_object('id', p.id, 'name', p.display_name, 'email', u.email) order by p.display_name)
          from school_admins a join profiles p on p.id = a.user_id join auth.users u on u.id = p.id where a.school_id = s.id), '[]'::json),
      'teachers', (select count(*) from school_staff t where t.school_id = s.id and t.status = 'confirmed'),
      'waiting', (select count(*) from school_staff t where t.school_id = s.id and t.status = 'pending'),
      'classes', (select count(*) from classes c where c.school_id = s.id)) order by s.name) from schools s), '[]'::json);
end $$;

create or replace function public.site_school_save(p_id uuid, p_name text) returns uuid language plpgsql security definer set search_path to 'public' as $$
declare i uuid := p_id;
begin
  if not _is_site_admin() then raise exception 'not authorized' using errcode = '42501'; end if;
  if i is null then insert into schools (name) values (btrim(p_name)) returning id into i;
  else update schools set name = btrim(p_name) where id = i; end if;
  return i;
end $$;

create or replace function public.site_school_delete(p_id uuid) returns void language plpgsql security definer set search_path to 'public' as $$
begin
  if not _is_site_admin() then raise exception 'not authorized' using errcode = '42501'; end if;
  if exists (select 1 from classes where school_id = p_id) or exists (select 1 from school_staff where school_id = p_id) then raise exception 'not empty'; end if;
  delete from schools where id = p_id;
end $$;

-- The address is the one the person signs in with (auth.users); the one on a profile can be edited by its owner.
create or replace function public.site_school_admin_add(p_school uuid, p_email text, p_sure boolean default false) returns json language plpgsql security definer set search_path to 'public' as $$
declare w record;
begin
  if not _is_site_admin() then raise exception 'not authorized' using errcode = '42501'; end if;
  select p.id, p.display_name, p.role, p.teacher_request, p.grade into w from auth.users u join profiles p on p.id = u.id
   where lower(u.email) = lower(btrim(p_email)) and u.email_confirmed_at is not null;
  if w.id is null then return json_build_object('result', 'none'); end if;
  if w.role <> 'teacher' and not p_sure then return json_build_object('result', 'learner', 'name', w.display_name, 'grade', w.grade); end if;
  insert into school_admins (school_id, user_id) values (p_school, w.id) on conflict do nothing;
  if not found then return json_build_object('result', 'already', 'name', w.display_name); end if;
  if w.role = 'teacher' and not exists (select 1 from school_staff where teacher_id = w.id and (status = 'confirmed' or school_id <> p_school)) then
    perform _school_confirm(p_school, w.id); end if;
  perform _school_note(p_school, 'admin_added', w.id);
  return json_build_object('result', 'added', 'name', w.display_name);
end $$;

create or replace function public.site_school_admin_remove(p_school uuid, p_user uuid) returns void language plpgsql security definer set search_path to 'public' as $$
begin
  if not _is_site_admin() then raise exception 'not authorized' using errcode = '42501'; end if;
  delete from school_admins where school_id = p_school and user_id = p_user;
  if found then perform _school_note(p_school, 'admin_removed', p_user); end if;
end $$;

/* ── co-teachers: a class of a school takes only that school's confirmed teachers ── */
create or replace function public.accept_co_teacher_invite(p_code text) returns uuid language plpgsql security definer set search_path to 'public' as $$
declare inv class_teacher_invites; sch uuid;
begin
  if not exists (select 1 from profiles where id = auth.uid() and role = 'teacher') then
    raise exception 'Only teacher accounts can co-teach a class';
  end if;
  select * into inv from class_teacher_invites
   where code = upper(regexp_replace(coalesce(p_code, ''), '\s', '', 'g'))
     and used_by is null and expires_at > now()
   for update;
  if inv.code is null then raise exception 'That code is not valid or has expired'; end if;
  if exists (select 1 from classes where id = inv.class_id and teacher_id = auth.uid()) then
    raise exception 'You already own this class';
  end if;
  select school_id into sch from classes where id = inv.class_id;
  if sch is not null and not _teaches_at(auth.uid(), sch) then
    raise exception 'Only teachers who are confirmed at % can co-teach this class. Choose your school on your Account page first', (select name from schools where id = sch);
  end if;
  if (select count(*) from class_teachers where class_id = inv.class_id) >= 5 then
    raise exception 'This class already has 5 co-teachers';
  end if;
  insert into class_teachers (class_id, teacher_id, added_by) values (inv.class_id, auth.uid(), inv.created_by)
  on conflict do nothing;
  update class_teacher_invites set used_by = auth.uid(), used_at = now() where code = inv.code;
  return inv.class_id;
end $$;

/* ── who may call what ─────────────────────────────────────────────── */
revoke all on function public._is_site_admin(), public._need_school_admin(uuid), public._teaches_at(uuid, uuid), public._school_note(uuid, text, uuid, text, uuid),
  public._school_confirm(uuid, uuid), public._class_school_guard() from public, anon, authenticated;
revoke all on function public.my_school(), public.list_schools(), public.school_ask(uuid), public.school_ask_cancel(), public.school_overview(uuid), public.school_class_list(uuid, uuid),
  public.school_history(uuid), public.school_decide(uuid, uuid, boolean), public.school_remove_teacher(uuid, uuid, boolean), public.school_move_class(uuid, uuid, uuid),
  public.school_remove_co_teacher(uuid, uuid, uuid), public.school_remove_learner(uuid, uuid, uuid, uuid, boolean), public.site_schools(), public.site_school_save(uuid, text),
  public.site_school_delete(uuid), public.site_school_admin_add(uuid, text, boolean), public.site_school_admin_remove(uuid, uuid), public.accept_co_teacher_invite(text) from public, anon;
grant execute on function public.my_school(), public.list_schools(), public.school_ask(uuid), public.school_ask_cancel(), public.school_overview(uuid), public.school_class_list(uuid, uuid),
  public.school_history(uuid), public.school_decide(uuid, uuid, boolean), public.school_remove_teacher(uuid, uuid, boolean), public.school_move_class(uuid, uuid, uuid),
  public.school_remove_co_teacher(uuid, uuid, uuid), public.school_remove_learner(uuid, uuid, uuid, uuid, boolean), public.site_schools(), public.site_school_save(uuid, text),
  public.site_school_delete(uuid), public.site_school_admin_add(uuid, text, boolean), public.site_school_admin_remove(uuid, uuid), public.accept_co_teacher_invite(text) to authenticated;
