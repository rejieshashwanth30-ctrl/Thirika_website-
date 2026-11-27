-- ==============================================================================
-- THIRIKA AURA — ADD ANTIQUE JEWELLERY CATEGORY MIGRATION (003)
-- ==============================================================================
-- Safe migration to expand the categories check constraint to support:
-- 1. antique-jewellery
-- 2. one-gram-gold
-- 3. hair-extensions
-- 4. sambirani
-- 5. blouse-stitching
-- (also keeps 'jewellery' for backwards compatibility)

alter table public.products drop constraint if exists products_category_check;

alter table public.products add constraint products_category_check 
  check (category in ('antique-jewellery', 'one-gram-gold', 'jewellery', 'hair-extensions', 'sambirani', 'blouse-stitching'));
