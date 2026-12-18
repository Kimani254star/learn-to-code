-- Run once in the SWEET FLOWERS Supabase project (SQL Editor).
-- AcaciCanvas Studio saves each login's projects here, so the same email + password
-- on Sweet Flowers and AcaciCanvas opens the same account and the same projects on any device.

create table if not exists public.codecanvas_data (
  user_id    uuid        not null references auth.users(id) on delete cascade,
  key        text        not null default 'data',
  value      text        not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, key)
);

alter table public.codecanvas_data enable row level security;

drop policy if exists "codecanvas own select" on public.codecanvas_data;
drop policy if exists "codecanvas own insert" on public.codecanvas_data;
drop policy if exists "codecanvas own update" on public.codecanvas_data;
drop policy if exists "codecanvas own delete" on public.codecanvas_data;

create policy "codecanvas own select" on public.codecanvas_data for select to authenticated using (auth.uid() = user_id);
create policy "codecanvas own insert" on public.codecanvas_data for insert to authenticated with check (auth.uid() = user_id);
create policy "codecanvas own update" on public.codecanvas_data for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "codecanvas own delete" on public.codecanvas_data for delete to authenticated using (auth.uid() = user_id);

grant select, insert, update, delete on public.codecanvas_data to authenticated;
