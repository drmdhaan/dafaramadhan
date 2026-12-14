-- ============================================================
-- Skema database portfolio Dafa (Supabase / PostgreSQL)
-- Cara pakai: Supabase Dashboard -> SQL Editor -> New query -> tempel semua -> Run
-- GANTI email di bawah (2 tempat dipakai berulang) kalau email login admin kamu berbeda.
-- ============================================================

-- 1) Tabel karya
create table if not exists public.works (
  id          uuid primary key default gen_random_uuid(),
  category    text not null check (category in ('harian', 'web')),
  title       text not null,
  link        text,                       -- link website (untuk kategori web), boleh kosong
  image_path  text not null,              -- path file di Storage bucket "portfolio"
  width       int,
  height      int,
  sort_order  int  not null default 0,    -- makin kecil makin awal; sama -> yang terbaru dulu
  created_at  timestamptz not null default now()
);
create index if not exists works_category_idx on public.works (category, sort_order, created_at desc);

-- 2) Keamanan (Row Level Security): semua orang boleh MELIHAT, hanya admin yang boleh mengubah
alter table public.works enable row level security;

drop policy if exists works_public_read on public.works;
create policy works_public_read on public.works for select using (true);

drop policy if exists works_admin_insert on public.works;
create policy works_admin_insert on public.works for insert to authenticated
  with check ((auth.jwt() ->> 'email') = 'dafaramadhan430@gmail.com');

drop policy if exists works_admin_update on public.works;
create policy works_admin_update on public.works for update to authenticated
  using ((auth.jwt() ->> 'email') = 'dafaramadhan430@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'dafaramadhan430@gmail.com');

drop policy if exists works_admin_delete on public.works;
create policy works_admin_delete on public.works for delete to authenticated
  using ((auth.jwt() ->> 'email') = 'dafaramadhan430@gmail.com');

-- 3) Storage: bucket publik "portfolio" untuk gambar
insert into storage.buckets (id, name, public)
values ('portfolio', 'portfolio', true)
on conflict (id) do nothing;

drop policy if exists portfolio_public_read on storage.objects;
create policy portfolio_public_read on storage.objects for select
  using (bucket_id = 'portfolio');

drop policy if exists portfolio_admin_insert on storage.objects;
create policy portfolio_admin_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'portfolio' and (auth.jwt() ->> 'email') = 'dafaramadhan430@gmail.com');

drop policy if exists portfolio_admin_update on storage.objects;
create policy portfolio_admin_update on storage.objects for update to authenticated
  using (bucket_id = 'portfolio' and (auth.jwt() ->> 'email') = 'dafaramadhan430@gmail.com');

drop policy if exists portfolio_admin_delete on storage.objects;
create policy portfolio_admin_delete on storage.objects for delete to authenticated
  using (bucket_id = 'portfolio' and (auth.jwt() ->> 'email') = 'dafaramadhan430@gmail.com');
