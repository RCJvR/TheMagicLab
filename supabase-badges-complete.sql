-- ============================================================
-- THE MAGIC LAB: the badges the database did not know yet
-- xp.js has 39 badges, but the badges table only had the first 27, and
-- user_badges only accepts a badge that is in that table. A learner who
-- earned one of these 12 got nothing, and a finished "invite a friend"
-- lesson could not be saved, because its badge (duo_1) was refused.
-- Only adds rows. Safe to run again.
-- ============================================================
insert into public.badges (id, icon, name, description, criteria) values
  ('tool_oracle', '🔮', 'Oracle''s Apprentice', 'Complete all AI Oracle lessons', '{"type": "tool_lessons", "tool": "ai-oracle", "value": 18}'::jsonb),
  ('tool_drawing', '📐', 'Master Draughtsman', 'Complete all Drawing Druid constructions', '{"type": "tool_lessons", "tool": "drawing-druid", "value": 134}'::jsonb),
  ('tool_science', '🔬', 'Renaissance Mind', 'Finish 5 science lessons', '{"type": "tool_lessons", "tool": "science-sage", "value": 5}'::jsonb),
  ('tool_tech', '🔧', 'Tech Titan', 'Complete all Tech Tower lessons', '{"type": "tool_lessons", "tool": "tech-tower", "value": 14}'::jsonb),
  ('tool_robot', '🤖', 'Realm Conqueror', 'Complete all 4 Robot Realm challenges', '{"type": "tool_lessons", "tool": "robot-realm", "value": 4}'::jsonb),
  ('tool_spike', '🐝', 'Spike Sorcerer', 'Run 20 programs in Spike Spellcaster', '{"type": "tool_code_runs", "tool": "spike-spellcaster", "value": 20}'::jsonb),
  ('tool_model', '🧊', 'Model Maker', 'Export 10 models from Model Mage', '{"type": "tool_lessons", "tool": "model-mage", "value": 10}'::jsonb),
  ('eight_tools', '🎪', 'Multi-Talented', 'Use 8 different tools', '{"type": "tools_used", "value": 8}'::jsonb),
  ('twelve_tools', '🌍', 'All-Rounder', 'Use all 12 tools', '{"type": "tools_used", "value": 12}'::jsonb),
  ('duo_1', '🤝', 'Study Buddies', 'Complete an invited lesson together with a friend', '{"type": "duo_lessons", "value": 1}'::jsonb),
  ('duo_5', '👯', 'Study Squad', 'Complete 5 lessons together with friends', '{"type": "duo_lessons", "value": 5}'::jsonb),
  ('duo_15', '🎓', 'Study Circle', 'Complete 15 lessons together with friends', '{"type": "duo_lessons", "value": 15}'::jsonb)
on conflict (id) do nothing;

-- Check: should be 39
select count(*) from public.badges;
