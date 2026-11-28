-- ==============================================================================
-- THIRIKA AURA — ADD AARI WORK & POOOJA THINGS CATEGORY MIGRATION (004)
-- ==============================================================================
-- Safe migration to expand the categories check constraint to support:
-- 1. antique-jewellery
-- 2. one-gram-gold
-- 3. hair-extensions
-- 4. aari-work
-- 5. blouse-stitching
-- 6. pooja-things
-- (also preserves 'sambirani' and 'jewellery' for backwards compatibility)

-- 1. Safely update the constraint
alter table public.products drop constraint if exists products_category_check;

alter table public.products add constraint products_category_check 
  check (category in (
    'antique-jewellery',
    'one-gram-gold',
    'jewellery',
    'hair-extensions',
    'aari-work',
    'blouse-stitching',
    'pooja-things',
    'sambirani'
  ));

-- 2. Migrate existing 'sambirani' records to 'pooja-things' without data loss
update public.products 
set category = 'pooja-things' 
where category = 'sambirani';

-- 3. Update default site settings tagline if present
update public.site_settings 
set tagline = 'Elevate Your Everyday Aura' 
where id = 'default';
