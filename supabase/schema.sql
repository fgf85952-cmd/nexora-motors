-- ============================================================================
-- NEXORA MOTORS JAPAN — SUPABASE CARS TABLE, STORAGE BUCKET & ADMIN RLS
-- Run this script once in Supabase Dashboard -> SQL Editor
-- ============================================================================

-- 1. Helper function to verify Admin-Only access via JWT role or allowlisted email
create or replace function public.is_nexora_admin()
returns boolean
language sql
stable
as $$
  select (
    (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
    or lower(coalesce(auth.jwt() ->> 'email', '')) in ('mujahidaliraza7@gmail.com')
  );
$$;

-- 2. Main `cars` inventory table matching all Admin Upload System sections
create table if not exists public.cars (
  id text primary key,
  -- 1. Basic Car Information
  car_name text not null,
  brand text not null,
  model text default '',
  manufacturing_year integer not null default 2023,
  variant text default '',
  registration_year integer,
  condition text not null default 'Used' check (condition in ('New', 'Used')),
  stock_id text default '',

  -- 2. Pricing Information
  selling_price numeric not null default 0,
  original_price numeric,
  fob_usd numeric not null default 0,
  negotiable boolean not null default false,
  currency text not null default 'USD' check (currency in ('USD', 'PKR')),
  featured boolean not null default false,

  -- 3. Car Specifications
  category text not null default 'JDM SPORTS',
  chassis text default '',
  engine_cc text default '',
  engine text default '',
  transmission text not null default 'Automatic',
  fuel_type text not null default 'Petrol',
  mileage_avg text default '',
  driven_km integer not null default 0,
  exterior_color text default '',
  interior_color text default '',
  seating_capacity integer default 5,
  body_type text default 'Sedan',
  drivetrain text default 'RWD',
  exterior_grade text default 'A',
  interior_grade text default 'A',

  -- 4. Media URLs (stored in Supabase Storage `car-media`)
  thumbnail_url text not null default '',
  media_gallery jsonb not null default '[]'::jsonb,
  video_url text default '',
  auction_sheet_url text default '',

  -- 5. Description & Notes
  short_description text default '',
  detailed_description text default '',
  highlights jsonb not null default '[]'::jsonb,
  additional_notes text default '',

  -- 6. Features Checklist
  features jsonb not null default '[]'::jsonb,
  tags jsonb not null default '[]'::jsonb,

  -- 7. Location & Availability
  city text default 'Yokohama',
  showroom_location text default 'Daikoku Pier Yard, Yokohama',
  availability_status text not null default 'Available',
  import_status text default 'Ready for Export',
  auction_house text default 'USS TOKYO',
  lot_number text default 'LOT #PENDING',
  auction_grade text default '4.5',

  -- 8. SEO Settings
  seo_title text default '',
  meta_description text default '',
  slug text default '',
  image_alt text default '',

  -- 9. Publishing State
  publish_status text not null default 'published' check (publish_status in ('draft', 'published', 'sold', 'reserved')),
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.cars
  add column if not exists tags jsonb not null default '[]'::jsonb;

create index if not exists cars_publish_status_idx on public.cars (publish_status);
create index if not exists cars_brand_idx on public.cars (brand);
create index if not exists cars_created_at_idx on public.cars (created_at desc);

-- Auto-update `updated_at`
create or replace function public.set_cars_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_cars_updated_at on public.cars;
create trigger trg_cars_updated_at
before update on public.cars
for each row execute function public.set_cars_updated_at();

-- 3. Enable Row Level Security (RLS) on `cars`
alter table public.cars enable row level security;

drop policy if exists "Public can read published cars" on public.cars;
create policy "Public can read published cars"
on public.cars
for select
using (publish_status <> 'draft' or public.is_nexora_admin());

drop policy if exists "Admins can insert cars" on public.cars;
create policy "Admins can insert cars"
on public.cars
for insert
to authenticated
with check (public.is_nexora_admin());

drop policy if exists "Admins can update cars" on public.cars;
create policy "Admins can update cars"
on public.cars
for update
to authenticated
using (public.is_nexora_admin())
with check (public.is_nexora_admin());

drop policy if exists "Admins can delete cars" on public.cars;
create policy "Admins can delete cars"
on public.cars
for delete
to authenticated
using (public.is_nexora_admin());

-- 4. Supabase Storage Bucket `car-media` for car photos, videos, and auction sheets
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'car-media',
  'car-media',
  true,
  52428800,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'video/mp4', 'video/webm', 'video/quicktime', 'application/pdf']
)
on conflict (id) do update set public = true;

drop policy if exists "Public read car-media" on storage.objects;
create policy "Public read car-media"
on storage.objects
for select
using (bucket_id = 'car-media');

drop policy if exists "Admin upload car-media" on storage.objects;
create policy "Admin upload car-media"
on storage.objects
for insert
to authenticated
with check (bucket_id = 'car-media' and public.is_nexora_admin());

drop policy if exists "Admin update car-media" on storage.objects;
create policy "Admin update car-media"
on storage.objects
for update
to authenticated
using (bucket_id = 'car-media' and public.is_nexora_admin());

drop policy if exists "Admin delete car-media" on storage.objects;
create policy "Admin delete car-media"
on storage.objects
for delete
to authenticated
using (bucket_id = 'car-media' and public.is_nexora_admin());

-- 5. Global Site Settings (`coming_soon` mode controlled from Admin Panel)
create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.site_settings enable row level security;

drop policy if exists "Public can read site_settings" on public.site_settings;
create policy "Public can read site_settings"
on public.site_settings
for select
using (true);

drop policy if exists "Admins can insert site_settings" on public.site_settings;
create policy "Admins can insert site_settings"
on public.site_settings
for insert
to authenticated
with check (public.is_nexora_admin());

drop policy if exists "Admins can update site_settings" on public.site_settings;
create policy "Admins can update site_settings"
on public.site_settings
for update
to authenticated
using (public.is_nexora_admin())
with check (public.is_nexora_admin());

insert into public.site_settings (key, value)
values ('coming_soon', '{"enabled": true}'::jsonb)
on conflict (key) do nothing;
