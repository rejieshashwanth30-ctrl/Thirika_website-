-- ==============================================================================
-- THIRIKA AURA — CONSOLIDATED DATABASE & STORAGE SETUP
-- ==============================================================================
-- Run this script in the Supabase SQL Editor.
-- It sets up all public tables, security policies, table permissions, and storage.

-- 1. PRODUCTS TABLE
create table if not exists public.products (
  id text primary key default gen_random_uuid()::text,
  name text not null,
  slug text not null unique,
  category text not null check (category in ('antique-jewellery', 'one-gram-gold', 'jewellery', 'hair-extensions', 'sambirani', 'blouse-stitching')),
  description text not null default '',
  price numeric(10, 2) not null check (price >= 0),
  is_published boolean not null default true,
  is_featured boolean not null default false,
  in_stock boolean not null default true,
  display_order integer not null default 0,
  options jsonb not null default '[]'::jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create index if not exists idx_products_slug on public.products(slug);
create index if not exists idx_products_category on public.products(category);
create index if not exists idx_products_published on public.products(is_published);
create index if not exists idx_products_featured on public.products(is_featured);

-- 2. PRODUCT IMAGES TABLE
create table if not exists public.product_images (
  id text primary key default gen_random_uuid()::text,
  product_id text not null references public.products(id) on delete cascade,
  url text not null,
  alt_text text not null default '',
  display_order integer not null default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create index if not exists idx_product_images_product_id on public.product_images(product_id);

-- 3. PRODUCT REVIEWS TABLE
create table if not exists public.product_reviews (
  id text primary key default gen_random_uuid()::text,
  product_id text not null references public.products(id) on delete cascade,
  author_name text not null default 'Valued Customer',
  rating integer not null check (rating >= 1 and rating <= 5),
  comment text not null default '',
  status text not null default 'pending' check (status in ('pending', 'approved', 'hidden')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create index if not exists idx_product_reviews_product_status on public.product_reviews(product_id, status);

-- 4. SITE SETTINGS TABLE
create table if not exists public.site_settings (
  id text primary key default 'default',
  business_name text not null default 'Thirika Aura',
  tagline text not null default '1 Gram Gold Jewellery, Sambirani, Hair Extensions & Blouse Stitching',
  whatsapp_number text not null default '9363578091',
  whatsapp_country_code text not null default '91',
  youtube_url text not null default 'https://youtube.com/@thirikaaura?si=py1T0u6R2CHd42Mo',
  about_story text not null default 'Thirika Aura is an independent boutique dedicated to authentic elegance, providing refined 1 gram gold jewellery, divine aromatic sambirani, premium hair extensions, and made-to-measure blouse stitching.',
  about_values text not null default 'We value traditional craft, honest materials, and personalized care for every customer.',
  contact_email text not null default '',
  contact_address text not null default '',
  delivery_info text not null default 'Orders are coordinated securely via WhatsApp. Delivery charges and timelines are shared upon order confirmation.',
  return_policy text not null default 'Please inspect items upon receipt. For any discrepancies, contact us immediately on WhatsApp for prompt resolution.',
  service_area text not null default 'Pan-India shipping available. Blouse stitching consultations available via WhatsApp.',
  faqs jsonb not null default '[
    {"question": "How do I place an order?", "answer": "Browse our collections, add desired items or options, and click ''Order on WhatsApp''. Your complete order summary will be pre-filled for you to send to our team."},
    {"question": "What is 1 gram gold jewellery?", "answer": "It is micro-plated jewellery made with traditional temple and wedding craftsmanship that offers the luster and elegance of gold for everyday and festive wear."},
    {"question": "How do custom blouse stitching orders work?", "answer": "Fill in your preferred blouse type and details on our Stitching page, then click ''Continue on WhatsApp''. You can share design photos and measurements directly in the chat."},
    {"question": "How is sambirani packaged?", "answer": "Our sambirani is carefully packaged in airtight boxes to preserve its natural fragrance and purity."}
  ]'::jsonb,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

insert into public.site_settings (id)
values ('default')
on conflict (id) do nothing;

-- 5. BLOUSE STITCHING ENQUIRIES TABLE
create table if not exists public.stitching_enquiries (
  id text primary key default gen_random_uuid()::text,
  customer_name text not null,
  contact_number text not null,
  blouse_type text not null,
  measurements_or_notes text default '',
  preferred_date text default '',
  status text not null default 'new' check (status in ('new', 'contacted', 'completed')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create index if not exists idx_stitching_enquiries_created on public.stitching_enquiries(created_at desc);

-- ==============================================================================
-- SCHEMA & TABLE PERMISSIONS
-- ==============================================================================
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to anon, authenticated;
grant all on all sequences in schema public to anon, authenticated;

alter default privileges in schema public grant select, insert, update, delete on tables to anon, authenticated;
alter default privileges in schema public grant all on sequences to anon, authenticated;

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================

alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.product_reviews enable row level security;
alter table public.site_settings enable row level security;
alter table public.stitching_enquiries enable row level security;

drop policy if exists "Public can view published products" on public.products;
drop policy if exists "Authenticated admin full access to products" on public.products;

drop policy if exists "Public can view images of published products" on public.product_images;
drop policy if exists "Authenticated admin full access to product_images" on public.product_images;

drop policy if exists "Public can view approved reviews" on public.product_reviews;
drop policy if exists "Public can insert pending review" on public.product_reviews;
drop policy if exists "Authenticated admin full access to product_reviews" on public.product_reviews;

drop policy if exists "Public can read site settings" on public.site_settings;
drop policy if exists "Authenticated admin full access to site_settings" on public.site_settings;

drop policy if exists "Public can submit stitching enquiry" on public.stitching_enquiries;
drop policy if exists "Authenticated admin full access to stitching_enquiries" on public.stitching_enquiries;

create policy "Public can view published products"
  on public.products for select
  using (is_published = true);

create policy "Authenticated admin full access to products"
  on public.products for all
  to authenticated
  using (true)
  with check (true);

create policy "Public can view images of published products"
  on public.product_images for select
  using (exists (
    select 1 from public.products
    where products.id = product_images.product_id
    and products.is_published = true
  ));

create policy "Authenticated admin full access to product_images"
  on public.product_images for all
  to authenticated
  using (true)
  with check (true);

create policy "Public can view approved reviews"
  on public.product_reviews for select
  using (status = 'approved');

create policy "Public can insert pending review"
  on public.product_reviews for insert
  with check (status = 'pending');

create policy "Authenticated admin full access to product_reviews"
  on public.product_reviews for all
  to authenticated
  using (true)
  with check (true);

create policy "Public can read site settings"
  on public.site_settings for select
  using (true);

create policy "Authenticated admin full access to site_settings"
  on public.site_settings for all
  to authenticated
  using (true)
  with check (true);

create policy "Public can submit stitching enquiry"
  on public.stitching_enquiries for insert
  with check (true);

create policy "Authenticated admin full access to stitching_enquiries"
  on public.stitching_enquiries for all
  to authenticated
  using (true)
  with check (true);

-- ==============================================================================
-- STORAGE BUCKET
-- ==============================================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'product-photos',
  'product-photos',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/jpg']
)
on conflict (id) do update set
  public = true;
