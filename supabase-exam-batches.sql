-- ============================================================
-- THE MAGIC LAB — Exam Sanctum: batch marking (2026-12-05)
-- A whole class set is sent to Anthropic's Message Batches API at half price; results
-- come back within the hour (at most 24 hours) and are collected by exam-mark-batch.
-- Run AFTER supabase-exam-sanctum.sql, -research.sql and -paper-scripts.sql. Safe to re-run.
--
-- exam_mark_batches  one submitted batch: which scripts, the memo as it was sent (so the
--                    replies are read against the memo the model saw), status and counts.
-- Staff read it; only the edge function (service role) writes it.
-- ============================================================

create table if not exists public.exam_mark_batches (
  id            uuid primary key default gen_random_uuid(),
  sitting_id    uuid not null references public.exam_sittings(id) on delete cascade,
  batch_id      text not null unique check (char_length(batch_id) <= 120),   -- Anthropic's id
  requests      jsonb not null check (pg_column_size(requests) < 2000000),   -- per attempt id: items asked, memo/wordbank hashes
  memo          jsonb not null check (pg_column_size(memo) < 2000000),       -- the memo the model saw
  status        text not null default 'submitted' check (status in ('submitted', 'collected', 'failed', 'canceled')),
  counts        jsonb,                                                       -- succeeded / errored / expired / canceled
  error         text check (char_length(error) <= 300),
  created_by    uuid references public.profiles(id) on delete set null,
  created_at    timestamptz not null default now(),
  collected_at  timestamptz
);
create index if not exists exam_mark_batches_sitting_idx on public.exam_mark_batches (sitting_id, created_at desc);
alter table public.exam_mark_batches enable row level security;
revoke all on public.exam_mark_batches from anon;
grant select on public.exam_mark_batches to authenticated;
drop policy if exists exam_mark_batches_staff on public.exam_mark_batches;
create policy exam_mark_batches_staff on public.exam_mark_batches for select to authenticated using (public.is_exam_staff());
