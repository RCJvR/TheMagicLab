-- A lesson or challenge that is finished again must not count twice.
-- Before: topics_complete counted every 'lesson_complete' event, so four
-- Robot Simulator challenges could show as "15 of 4".
-- Now it counts each topic once per grade. 3D models exported (model-mage,
-- topic 'Model Exported') still count one by one, as its badge asks for ten.
-- Same columns and types, so nothing that reads the view has to change.
-- Applied to the live database on 2026-12-31. Safe to run more than once.
-- security_invoker must stay: it makes the view follow each person's own access rules.
create or replace view public.tool_progress with (security_invoker = true) as
select user_id,
       tool,
       count(distinct (topic, grade)) filter (where event_type = 'lesson_complete' and topic is distinct from 'Model Exported')
         + count(*) filter (where event_type = 'lesson_complete' and topic = 'Model Exported') as topics_complete,
       count(distinct topic) filter (where event_type = any (array['lesson_complete', 'topic_started'])) as topics_seen,
       count(*) filter (where event_type = 'quiz_correct') as quiz_correct,
       count(*) filter (where event_type = any (array['quiz_correct', 'quiz_wrong'])) as quiz_total,
       count(*) filter (where event_type = 'code_run') as code_runs,
       max(created_at) as last_active
from public.progress_events
group by user_id, tool;
