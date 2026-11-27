-- ==============================================================================
-- THIRIKA AURA — SUPABASE STORAGE SETUP (002_storage_and_auth.sql)
-- ==============================================================================
-- Run this script in the Supabase SQL Editor to register the 'product-photos'
-- storage bucket.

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
