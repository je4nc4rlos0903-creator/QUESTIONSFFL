-- StudyQuest 0.5 — execute uma vez no SQL Editor do SEU projeto Supabase.
-- Idempotente: não apaga dados nem altera tabelas de outros aplicativos.
begin;

create table if not exists public.studyquest_v1_accounts (
  user_id uuid primary key references auth.users(id) on delete cascade,
  revision bigint not null default 0 check (revision >= 0),
  updated_at timestamptz not null default now()
);
create table if not exists public.studyquest_v1_items (
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null check (kind in ('questions','notebooks','documents','attempts','results','notes','flags','reviews','profile','session')),
  item_id text not null check (length(item_id) between 1 and 200),
  record jsonb,
  deleted boolean not null default false,
  revision bigint not null check (revision > 0),
  primary key (user_id,kind,item_id),
  check ((deleted and record is null) or (not deleted and jsonb_typeof(record)='object'))
);
create index if not exists studyquest_v1_items_delta_idx on public.studyquest_v1_items(user_id,revision,kind,item_id);

alter table public.studyquest_v1_accounts enable row level security;
alter table public.studyquest_v1_items enable row level security;

-- RLS for direct reads. Ordinary clients may not insert/update/delete rows
-- directly; only the atomic, version-checked RPC below may do so.
revoke all on public.studyquest_v1_accounts, public.studyquest_v1_items from public, anon, authenticated;
grant select on public.studyquest_v1_accounts, public.studyquest_v1_items to authenticated;
drop policy if exists "sq_v1_read_own_account" on public.studyquest_v1_accounts;
create policy "sq_v1_read_own_account" on public.studyquest_v1_accounts for select
  to authenticated using ((select auth.uid())=user_id);
drop policy if exists "sq_v1_read_own_items" on public.studyquest_v1_items;
create policy "sq_v1_read_own_items" on public.studyquest_v1_items for select
  to authenticated using ((select auth.uid())=user_id);

-- Read one consistent page of changes since the last locally committed revision.
-- Tombstones preserve deletions even after a device has been offline.
create or replace function public.studyquest_v1_pull(
  p_since bigint default 0,
  p_until bigint default null,
  p_after_kind text default '',
  p_after_id text default '',
  p_limit integer default 200
) returns jsonb
language plpgsql stable security invoker set search_path=''
as $$
declare
  v_user uuid := auth.uid();
  v_rev bigint;
  v_items jsonb;
  v_count integer;
  v_limit integer := greatest(1,least(coalesce(p_limit,200),250));
begin
  if v_user is null then raise exception 'Autenticação obrigatória' using errcode='42501'; end if;
  if p_since is null or p_since<0 then raise exception 'Revisão inválida'; end if;
  select coalesce((select a.revision from public.studyquest_v1_accounts a where a.user_id=v_user),0) into v_rev;
  if (p_until is not null and v_rev<>p_until) or p_since>v_rev then
    return jsonb_build_object('retry',true,'revision',v_rev,'items','[]'::jsonb);
  end if;
  select coalesce(jsonb_agg(jsonb_build_object('kind',r.kind,'id',r.item_id,'record',r.record,'deleted',r.deleted) order by r.kind,r.item_id),'[]'::jsonb),count(*)::integer
    into v_items,v_count
    from (
      select i.kind,i.item_id,i.record,i.deleted
      from public.studyquest_v1_items i
      where i.user_id=v_user and i.revision>p_since and i.revision<=v_rev
        and (i.kind,i.item_id)>(coalesce(p_after_kind,''),coalesce(p_after_id,''))
      order by i.kind,i.item_id limit v_limit
    ) r;
  return jsonb_build_object('retry',false,'revision',v_rev,'items',v_items,'more',v_count=v_limit);
end;
$$;

-- Grant only authenticated users; derive owner exclusively from auth.uid().
-- Atomic row lock + revision check makes simultaneous writes detectable.
create or replace function public.studyquest_v1_push(
  p_expected bigint,
  p_changes jsonb
) returns jsonb
language plpgsql security definer set search_path=''
as $$
declare
  v_user uuid := auth.uid();
  v_rev bigint;
  v_new bigint;
  v_count integer;
begin
  if v_user is null then raise exception 'Autenticação obrigatória' using errcode='42501'; end if;
  if p_expected is null or p_expected<0 or p_changes is null or jsonb_typeof(p_changes)<>'array' then raise exception 'Lote inválido'; end if;
  v_count := jsonb_array_length(p_changes);
  if v_count>200 then raise exception 'Lote maior que 200 registros'; end if;
  if exists (
    select 1 from jsonb_array_elements(p_changes) c
    where jsonb_typeof(c)<>'object'
      or coalesce(c->>'kind','') not in ('questions','notebooks','documents','attempts','results','notes','flags','reviews','profile','session')
      or coalesce(c->>'id','') !~ '^[a-zA-Z0-9_-]{1,200}$'
      or jsonb_typeof(c->'deleted') is distinct from 'boolean'
      or ((c->>'deleted')='false' and jsonb_typeof(c->'record') is distinct from 'object')
      or ((c->>'kind') in ('profile','session') and c->>'id'<>'one')
  ) then raise exception 'Registro inválido'; end if;
  if exists (
    select 1 from jsonb_array_elements(p_changes) c group by c->>'kind',c->>'id' having count(*)>1
  ) then raise exception 'Registros duplicados no lote'; end if;

  insert into public.studyquest_v1_accounts(user_id) values(v_user) on conflict(user_id) do nothing;
  select revision into v_rev from public.studyquest_v1_accounts where user_id=v_user for update;
  if p_expected<>v_rev then return jsonb_build_object('ok',false,'revision',v_rev); end if;
  if v_count=0 then return jsonb_build_object('ok',true,'revision',v_rev); end if;
  v_new:=v_rev+1;
  insert into public.studyquest_v1_items(user_id,kind,item_id,record,deleted,revision)
    select v_user,c->>'kind',c->>'id',
      case when (c->>'deleted')::boolean then null else c->'record' end,
      (c->>'deleted')::boolean,v_new
    from jsonb_array_elements(p_changes) c
    on conflict(user_id,kind,item_id) do update
      set record=excluded.record,deleted=excluded.deleted,revision=excluded.revision;
  update public.studyquest_v1_accounts set revision=v_new,updated_at=now() where user_id=v_user;
  return jsonb_build_object('ok',true,'revision',v_new);
end;
$$;
revoke all on function public.studyquest_v1_pull(bigint,bigint,text,text,integer) from public, anon, authenticated;
revoke all on function public.studyquest_v1_push(bigint,jsonb) from public, anon, authenticated;
grant execute on function public.studyquest_v1_pull(bigint,bigint,text,text,integer) to authenticated;
grant execute on function public.studyquest_v1_push(bigint,jsonb) to authenticated;

-- Private Storage, file paths restart with the authenticated user's UUID.
-- A project-level file limit may be smaller than the requested 50 MiB.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('studyquest-pdfs','studyquest-pdfs',false,52428800,array['application/pdf']::text[])
on conflict(id) do update set public=false,file_size_limit=52428800,allowed_mime_types=array['application/pdf']::text[];
drop policy if exists "sq_v1_storage_own_select" on storage.objects;
create policy "sq_v1_storage_own_select" on storage.objects for select to authenticated
  using (bucket_id='studyquest-pdfs' and (storage.foldername(name))[1]=(select auth.uid()::text));
drop policy if exists "sq_v1_storage_own_insert" on storage.objects;
create policy "sq_v1_storage_own_insert" on storage.objects for insert to authenticated
  with check (bucket_id='studyquest-pdfs' and (storage.foldername(name))[1]=(select auth.uid()::text));
drop policy if exists "sq_v1_storage_own_update" on storage.objects;
create policy "sq_v1_storage_own_update" on storage.objects for update to authenticated
  using (bucket_id='studyquest-pdfs' and (storage.foldername(name))[1]=(select auth.uid()::text))
  with check (bucket_id='studyquest-pdfs' and (storage.foldername(name))[1]=(select auth.uid()::text));
-- This restrictive policy additionally prevents any unrelated permissive
-- Storage rule from granting access to another user's StudyQuest objects.
drop policy if exists "sq_v1_storage_private_guard" on storage.objects;
create policy "sq_v1_storage_private_guard" on storage.objects as restrictive for all to public
  using (bucket_id<>'studyquest-pdfs' or (storage.foldername(name))[1]=(select auth.uid()::text))
  with check (bucket_id<>'studyquest-pdfs' or (storage.foldername(name))[1]=(select auth.uid()::text));
-- No DELETE policy: the app does not silently remove originals. Manage
-- unused cloud files explicitly using the dashboard after making a backup.
commit;
