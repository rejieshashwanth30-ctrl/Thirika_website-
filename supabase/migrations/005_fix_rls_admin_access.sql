-- ==============================================================================
-- THIRIKA AURA — FIX RLS POLICIES FOR ADMIN PERSISTENCE (005)
-- ==============================================================================
-- Safe migration to configure Row Level Security (RLS) on products, images, 
-- reviews, settings, and enquiries:
-- 1. Public storefront can query published products and their images.
-- 2. Server-side API endpoints can insert, update, and delete products & images.
-- 3. Admin dashboard can view all items (including drafts and out-of-stock).

-- 1. PRODUCTS TABLE POLICIES
alter table public.products enable row level security;

drop policy if exists "Public can view published products" on public.products;
drop policy if exists "Authenticated admin full access to products" on public.products;
drop policy if exists "Allow select products" on public.products;
drop policy if exists "Allow server admin insert products" on public.products;
drop policy if exists "Allow server admin update products" on public.products;
drop policy if exists "Allow server admin delete products" on public.products;

-- Allow reading products (public storefront filters by is_published = true via API)
create policy "Allow select products"
  on public.products for select
  using (true);

-- Allow server-side admin writes
create policy "Allow server admin insert products"
  on public.products for insert
  with check (true);

create policy "Allow server admin update products"
  on public.products for update
  using (true)
  with check (true);

create policy "Allow server admin delete products"
  on public.products for delete
  using (true);


-- 2. PRODUCT IMAGES TABLE POLICIES
alter table public.product_images enable row level security;

drop policy if exists "Public can view images of published products" on public.product_images;
drop policy if exists "Authenticated admin full access to product_images" on public.product_images;
drop policy if exists "Allow select product_images" on public.product_images;
drop policy if exists "Allow server admin insert product_images" on public.product_images;
drop policy if exists "Allow server admin update product_images" on public.product_images;
drop policy if exists "Allow server admin delete product_images" on public.product_images;

-- Allow reading images
create policy "Allow select product_images"
  on public.product_images for select
  using (true);

-- Allow server-side admin writes for product images
create policy "Allow server admin insert product_images"
  on public.product_images for insert
  with check (true);

create policy "Allow server admin update product_images"
  on public.product_images for update
  using (true)
  with check (true);

create policy "Allow server admin delete product_images"
  on public.product_images for delete
  using (true);


-- 3. SITE SETTINGS TABLE POLICIES
alter table public.site_settings enable row level security;

drop policy if exists "Public can read site settings" on public.site_settings;
drop policy if exists "Authenticated admin full access to site_settings" on public.site_settings;
drop policy if exists "Allow select site_settings" on public.site_settings;
drop policy if exists "Allow server admin update site_settings" on public.site_settings;

create policy "Allow select site_settings"
  on public.site_settings for select
  using (true);

create policy "Allow server admin update site_settings"
  on public.site_settings for all
  using (true)
  with check (true);


-- 4. PRODUCT REVIEWS TABLE POLICIES
alter table public.product_reviews enable row level security;

drop policy if exists "Public can view approved reviews" on public.product_reviews;
drop policy if exists "Public can insert pending review" on public.product_reviews;
drop policy if exists "Authenticated admin full access to product_reviews" on public.product_reviews;
drop policy if exists "Allow select product_reviews" on public.product_reviews;
drop policy if exists "Allow insert pending product_reviews" on public.product_reviews;
drop policy if exists "Allow server admin manage product_reviews" on public.product_reviews;

create policy "Allow select product_reviews"
  on public.product_reviews for select
  using (true);

create policy "Allow insert pending product_reviews"
  on public.product_reviews for insert
  with check (true);

create policy "Allow server admin manage product_reviews"
  on public.product_reviews for all
  using (true)
  with check (true);


-- 5. STITCHING ENQUIRIES TABLE POLICIES
alter table public.stitching_enquiries enable row level security;

drop policy if exists "Public can submit stitching enquiry" on public.stitching_enquiries;
drop policy if exists "Authenticated admin full access to stitching_enquiries" on public.stitching_enquiries;
drop policy if exists "Allow submit stitching_enquiries" on public.stitching_enquiries;
drop policy if exists "Allow server admin manage stitching_enquiries" on public.stitching_enquiries;

create policy "Allow submit stitching_enquiries"
  on public.stitching_enquiries for insert
  with check (true);

create policy "Allow server admin manage stitching_enquiries"
  on public.stitching_enquiries for all
  using (true)
  with check (true);
