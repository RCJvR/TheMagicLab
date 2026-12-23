-- ============================================================
-- THE MAGIC LAB — Exam Sanctum: Safe Exam Browser check
-- Run after supabase-exam-sanctum.sql. Safe to run twice.
--
-- exam_join() gets two extra, optional arguments: the page's address and
-- what Safe Exam Browser says about it, SHA-256(address + Config Key).
-- For a sitting with lockdown = 'seb' the paper is handed out only when
-- that matches exam_sittings.seb_config_key (set by the teacher's monitor
-- when it makes the .seb file; see assets/exam-seb.js).
-- Other sittings work exactly as before.
-- ============================================================
begin;

-- The old two-argument version must go, or a two-argument call would be ambiguous.
drop function if exists public.exam_join(text, text);

create or replace function public.exam_join(p_code text, p_client text default null,
  p_seb_url text default null, p_seb_hash text default null)
returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  s exam_sittings; p exam_papers; a exam_attempts;
  v_roster uuid; v_extra int; v_mins numeric;
begin
  if uid is null then raise exception 'Sign in first.'; end if;
  select * into s from exam_sittings where join_code = upper(regexp_replace(coalesce(p_code, ''), '\s', '', 'g'));
  if not found then raise exception 'That code is not right. Check it with your teacher.'; end if;
  select id into v_roster from class_roster where class_id = s.class_id and student_id = uid and active;
  if v_roster is null then raise exception 'You are not in the class for this paper. Ask your teacher to add you.'; end if;

  perform exam_close_expired(s.id);
  select * into a from exam_attempts where sitting_id = s.id and student_id = uid;

  -- Safe Exam Browser sittings: the browser must prove it runs this sitting's settings file.
  -- A paper that is already handed in shows no questions, so it needs no proof.
  if s.lockdown = 'seb' and (a.id is null or a.status <> 'submitted') then
    if s.seb_config_key is null then
      raise exception 'Your teacher still has to make the Safe Exam Browser file for this paper.';
    end if;
    if p_seb_hash is null then
      raise exception 'This paper opens only in Safe Exam Browser. Open the .seb file your teacher gave you.';
    end if;
    if coalesce(p_seb_url, '') !~ '^https://(www\.)?themagiclab\.co\.za/exam-sit(\.html)?(\?[^#]*)?$'
       or lower(p_seb_hash) <> encode(sha256(convert_to(p_seb_url || s.seb_config_key, 'UTF8')), 'hex') then
      raise exception 'This Safe Exam Browser file is not the one for this paper. Close Safe Exam Browser and open the newest .seb file from your teacher.';
    end if;
  end if;

  if a.id is null then
    if not s.is_open then raise exception 'This paper is not open yet. Wait for your teacher.'; end if;
    if s.opens_at is not null and now() < s.opens_at then raise exception 'This paper opens at %.', to_char(s.opens_at at time zone 'Africa/Johannesburg', 'HH24:MI'); end if;
    if s.last_start_at is not null and now() > s.last_start_at then raise exception 'It is too late to start this paper. Speak to your teacher.'; end if;
    select minutes_per_hour into v_extra from exam_time_extra where roster_id = v_roster;
    v_mins := s.minutes + coalesce(v_extra, 0) * s.minutes / 60.0;
    insert into exam_attempts (sitting_id, student_id, roster_id, deadline, client_info)
    values (s.id, uid, v_roster, now() + make_interval(secs => round(v_mins * 60)), left(p_client, 300))
    returning * into a;
    insert into exam_events (attempt_id, kind, detail) values (a.id, 'start', left(p_client, 200));
  elsif a.status <> 'submitted' then
    insert into exam_events (attempt_id, kind, detail) values (a.id, 'resume', left(p_client, 200));
  end if;

  select * into p from exam_papers where id = s.paper_id;
  return jsonb_build_object(
    'attempt_id', a.id, 'sitting_id', s.id, 'title', s.title, 'minutes', s.minutes,
    'status', a.status, 'deadline', a.deadline, 'server_now', now(),
    'lock_on_exit', s.lock_on_exit, 'shuffle', s.shuffle, 'lockdown', s.lockdown,
    'answers', a.answers,
    'paper', case when a.status = 'submitted' then null else p.learner end,
    'total', p.total
  );
end $$;

revoke execute on function public.exam_join(text, text, text, text) from public, anon;
grant execute on function public.exam_join(text, text, text, text) to authenticated;

commit;
notify pgrst, 'reload schema';
