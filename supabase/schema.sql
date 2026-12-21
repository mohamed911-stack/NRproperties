-- NR Properties & Developers — Supabase Schema
-- Run via Supabase SQL Editor or MCP execute_sql

create extension if not exists pgcrypto;

-- 1. Admin Users Allowlist (NO user_metadata reliance; checked directly via RLS)
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

create policy "Admins can view own admin record"
  on public.admin_users for select
  to authenticated
  using ((select auth.uid()) = user_id);

-- Helper: updated_at trigger (SECURITY INVOKER by default)
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 2. Hero Posters (Home page slider)
create table if not exists public.posters (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  subtitle text,
  cta_label text,
  cta_href text,
  image_url text not null,
  storage_path text,
  mobile_image_url text,
  mobile_storage_path text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_posters_active_order
  on public.posters (is_active, sort_order, created_at desc);

drop trigger if exists trg_posters_updated_at on public.posters;
create trigger trg_posters_updated_at
  before update on public.posters
  for each row execute function public.set_updated_at();

alter table public.posters enable row level security;

create policy "Public can read active posters"
  on public.posters for select
  to anon, authenticated
  using (is_active = true);

create policy "Admins can read all posters"
  on public.posters for select
  to authenticated
  using (exists (select 1 from public.admin_users where user_id = (select auth.uid())));

create policy "Admins can insert posters"
  on public.posters for insert
  to authenticated
  with check (exists (select 1 from public.admin_users where user_id = (select auth.uid())));

create policy "Admins can update posters"
  on public.posters for update
  to authenticated
  using (exists (select 1 from public.admin_users where user_id = (select auth.uid())))
  with check (exists (select 1 from public.admin_users where user_id = (select auth.uid())));

create policy "Admins can delete posters"
  on public.posters for delete
  to authenticated
  using (exists (select 1 from public.admin_users where user_id = (select auth.uid())));

-- 3. Projects / Properties (Powers Home page & /projects & /projects/[slug])
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  status text not null default 'ongoing' check (status in ('ongoing', 'completed', 'upcoming')),
  property_type text not null default 'plots' check (property_type in ('plots', 'villas', 'independent_houses', 'apartments', 'commercial')),
  is_featured boolean not null default false,
  is_sold_out boolean not null default false,
  is_published boolean not null default true,
  location text not null,
  full_address text,
  approval text,
  price_label text not null,
  price_note text,
  area_range text,
  total_units text,
  short_description text,
  description text,
  cover_image_url text,
  cover_storage_path text,
  brochure_url text,
  brochure_storage_path text,
  video_url text,
  map_embed_url text,
  highlights jsonb not null default '[]'::jsonb,
  nearby_schools jsonb not null default '[]'::jsonb,
  nearby_hospitals jsonb not null default '[]'::jsonb,
  nearby_connectivity jsonb not null default '[]'::jsonb,
  plot_units jsonb not null default '[]'::jsonb,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_projects_status_published
  on public.projects (status, is_published, sort_order);

create index if not exists idx_projects_featured
  on public.projects (is_featured, is_published, sort_order);

drop trigger if exists trg_projects_updated_at on public.projects;
create trigger trg_projects_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

alter table public.projects enable row level security;

create policy "Public can read published projects"
  on public.projects for select
  to anon, authenticated
  using (is_published = true);

create policy "Admins can read all projects"
  on public.projects for select
  to authenticated
  using (exists (select 1 from public.admin_users where user_id = (select auth.uid())));

create policy "Admins can insert projects"
  on public.projects for insert
  to authenticated
  with check (exists (select 1 from public.admin_users where user_id = (select auth.uid())));

create policy "Admins can update projects"
  on public.projects for update
  to authenticated
  using (exists (select 1 from public.admin_users where user_id = (select auth.uid())))
  with check (exists (select 1 from public.admin_users where user_id = (select auth.uid())));

create policy "Admins can delete projects"
  on public.projects for delete
  to authenticated
  using (exists (select 1 from public.admin_users where user_id = (select auth.uid())));

-- 4. Project Gallery Images
create table if not exists public.project_images (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  image_url text not null,
  storage_path text,
  caption text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_project_images_project_id
  on public.project_images (project_id, sort_order);

alter table public.project_images enable row level security;

create policy "Public can read images of published projects"
  on public.project_images for select
  to anon, authenticated
  using (
    exists (
      select 1 from public.projects p
      where p.id = project_images.project_id and p.is_published = true
    )
  );

create policy "Admins can read all project images"
  on public.project_images for select
  to authenticated
  using (exists (select 1 from public.admin_users where user_id = (select auth.uid())));

create policy "Admins can insert project images"
  on public.project_images for insert
  to authenticated
  with check (exists (select 1 from public.admin_users where user_id = (select auth.uid())));

create policy "Admins can update project images"
  on public.project_images for update
  to authenticated
  using (exists (select 1 from public.admin_users where user_id = (select auth.uid())))
  with check (exists (select 1 from public.admin_users where user_id = (select auth.uid())));

create policy "Admins can delete project images"
  on public.project_images for delete
  to authenticated
  using (exists (select 1 from public.admin_users where user_id = (select auth.uid())));

-- 5. Enquiries / Leads
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text,
  phone text not null,
  subject text,
  message text,
  project_id uuid references public.projects(id) on delete set null,
  project_title text,
  source text not null default 'website' check (source in ('modal', 'contact', 'project_detail', 'website')),
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_enquiries_status_created
  on public.enquiries (status, created_at desc);

drop trigger if exists trg_enquiries_updated_at on public.enquiries;
create trigger trg_enquiries_updated_at
  before update on public.enquiries
  for each row execute function public.set_updated_at();

alter table public.enquiries enable row level security;

create policy "Public can submit enquiries"
  on public.enquiries for insert
  to anon, authenticated
  with check (status = 'new');

create policy "Admins can read enquiries"
  on public.enquiries for select
  to authenticated
  using (exists (select 1 from public.admin_users where user_id = (select auth.uid())));

create policy "Admins can update enquiries"
  on public.enquiries for update
  to authenticated
  using (exists (select 1 from public.admin_users where user_id = (select auth.uid())))
  with check (exists (select 1 from public.admin_users where user_id = (select auth.uid())));

create policy "Admins can delete enquiries"
  on public.enquiries for delete
  to authenticated
  using (exists (select 1 from public.admin_users where user_id = (select auth.uid())));

-- 6. Storage Buckets (public read, admin-only write/update/delete)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('posters', 'posters', true, 10485760, array['image/jpeg', 'image/png', 'image/webp']),
  ('projects', 'projects', true, 10485760, array['image/jpeg', 'image/png', 'image/webp']),
  ('brochures', 'brochures', true, 20971520, array['application/pdf'])
on conflict (id) do nothing;

-- Storage RLS policies
drop policy if exists "Public can view NR media" on storage.objects;
create policy "Public can view NR media"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id in ('posters', 'projects', 'brochures'));

drop policy if exists "Admins can upload NR media" on storage.objects;
create policy "Admins can upload NR media"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id in ('posters', 'projects', 'brochures')
    and exists (select 1 from public.admin_users where user_id = (select auth.uid()))
  );

drop policy if exists "Admins can update NR media" on storage.objects;
create policy "Admins can update NR media"
  on storage.objects for update
  to authenticated
  using (
    bucket_id in ('posters', 'projects', 'brochures')
    and exists (select 1 from public.admin_users where user_id = (select auth.uid()))
  )
  with check (
    bucket_id in ('posters', 'projects', 'brochures')
    and exists (select 1 from public.admin_users where user_id = (select auth.uid()))
  );

drop policy if exists "Admins can delete NR media" on storage.objects;
create policy "Admins can delete NR media"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id in ('posters', 'projects', 'brochures')
    and exists (select 1 from public.admin_users where user_id = (select auth.uid()))
  );

-- Explicit Data API grants (defense in depth)
grant usage on schema public to anon, authenticated;
grant select on public.posters, public.projects, public.project_images to anon, authenticated;
grant insert on public.enquiries to anon, authenticated;
grant select on public.admin_users to authenticated;
grant insert, update, delete on public.posters, public.projects, public.project_images to authenticated;
grant select, update, delete on public.enquiries to authenticated;

