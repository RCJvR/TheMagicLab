-- ============================================================
-- THE MAGIC LAB — supabase-notebook-media.sql
-- Pictures in Study Spellbook notes. Run after notebook-schema.sql.
-- Safe to re-run. Adds only: one private bucket, three functions, four policies.
--
-- A picture is a JPEG at <owner id>/<picture id>.jpg. The page's document holds
-- only that path. The learner can always read their own pictures; adding and
-- deleting needs Pro, and one learner can keep 100 MB. A teacher can open a
-- picture only while a page that shows it is shared with one of their classes.
-- ============================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('notebook-media', 'notebook-media', false, 1572864, array['image/jpeg'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

-- How much the signed-in learner has stored, in bytes, and the limit.
create or replace function public.notebook_media_usage()
returns table (used bigint, max_bytes bigint)
language sql stable security definer set search_path = '' as $$
  select coalesce(sum((o.metadata->>'size')::bigint), 0)::bigint, 104857600::bigint
  from storage.objects o
  where o.bucket_id = 'notebook-media' and o.name like auth.uid()::text || '/%';
$$;
revoke all on function public.notebook_media_usage() from public, anon;
grant execute on function public.notebook_media_usage() to authenticated;

-- May the signed-in teacher open this picture? Only if a page of its owner that
-- shows it is shared with one of the teacher's classes.
create or replace function public.notebook_media_shared_with_me(p_name text) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1
    from public.notebook_shares s
    join public.notebook_pages p on p.id = s.page_id and p.deleted_at is null
    where p.owner::text = split_part(p_name, '/', 1)
      and public.is_class_teacher(s.class_id)
      and strpos(p.doc::text, p_name) > 0
  );
$$;
revoke all on function public.notebook_media_shared_with_me(text) from public, anon;
grant execute on function public.notebook_media_shared_with_me(text) to authenticated;

-- The learner's pictures that no page shows any more (pages in the bin still
-- count for 30 days). Only pictures older than 35 days, so a page still waiting
-- to back up from another device is safe. The notebook deletes these itself.
create or replace function public.notebook_unused_media() returns setof text
language sql stable security definer set search_path = '' as $$
  select o.name
  from storage.objects o
  where o.bucket_id = 'notebook-media' and o.name like auth.uid()::text || '/%'
    and o.created_at < now() - interval '35 days'
    and not exists (
      select 1 from public.notebook_pages p
      where p.owner = auth.uid()
        and (p.deleted_at is null or p.deleted_at > now() - interval '30 days')
        and strpos(p.doc::text, o.name) > 0)
  limit 200;
$$;
revoke all on function public.notebook_unused_media() from public, anon;
grant execute on function public.notebook_unused_media() to authenticated;

drop policy if exists "Learner reads own notebook pictures"    on storage.objects;
drop policy if exists "Learner adds own notebook pictures"     on storage.objects;
drop policy if exists "Learner deletes own notebook pictures"  on storage.objects;
drop policy if exists "Class teacher reads shared notebook pictures" on storage.objects;

create policy "Learner reads own notebook pictures" on storage.objects
  for select to authenticated
  using (bucket_id = 'notebook-media' and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy "Learner adds own notebook pictures" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'notebook-media'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and name ~ '^[0-9a-f-]{36}/[0-9a-f-]{36}\.jpg$'
    and public.notebook_can_write()
    and (select u.used < u.max_bytes from public.notebook_media_usage() u));

create policy "Learner deletes own notebook pictures" on storage.objects
  for delete to authenticated
  using (bucket_id = 'notebook-media' and (storage.foldername(name))[1] = (select auth.uid())::text and public.notebook_can_write());

create policy "Class teacher reads shared notebook pictures" on storage.objects
  for select to authenticated
  using (bucket_id = 'notebook-media' and public.notebook_media_shared_with_me(name));
