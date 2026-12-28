-- Kaody — APK download click counter (Supabase / PostgreSQL)
-- Run once in the Supabase SQL editor (Dashboard → SQL Editor → New query).

create table if not exists public.apk_downloads (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  source     text not null check (char_length(source) between 1 and 40),
  version    text not null check (char_length(version) between 1 and 20)
);

create index if not exists apk_downloads_created_at_idx
  on public.apk_downloads (created_at desc);

-- Row Level Security: the publishable key ships in the browser, so it may
-- only INSERT. There are deliberately no SELECT / UPDATE / DELETE policies,
-- which means visitors cannot read, modify or erase the counts.
alter table public.apk_downloads enable row level security;

drop policy if exists "record apk download click" on public.apk_downloads;
create policy "record apk download click"
  on public.apk_downloads
  for insert
  to anon
  with check (true);

grant insert on public.apk_downloads to anon;

-- ── Public aggregate for the hero badge ────────────────────────────────────
-- Exposes ONLY the total count to visitors (no rows), via
-- POST /rest/v1/rpc/apk_download_count with the publishable key.
-- Debug/test rows from the setup are excluded.
create or replace function public.apk_download_count()
returns bigint
language sql
stable
security definer
set search_path = public
as $$
  select count(*)
  from public.apk_downloads
  where source <> 'debug' and version <> '0.0.0';
$$;

revoke all on function public.apk_download_count() from public;
grant execute on function public.apk_download_count() to anon;

notify pgrst, 'reload schema';

-- ── Reading the numbers (SQL editor / service role only) ───────────────────
--
-- Total clicks:
--   select count(*) as clics from public.apk_downloads;
--
-- Clicks per day and per button:
--   select date_trunc('day', created_at) as jour, source, count(*) as clics
--   from public.apk_downloads
--   group by 1, 2
--   order by 1 desc, clics desc;
--
-- Clicks in the last 7 days, per day:
--   select date_trunc('day', created_at) as jour, count(*) as clics
--   from public.apk_downloads
--   where created_at > now() - interval '7 days'
--   group by 1
--   order by 1;
