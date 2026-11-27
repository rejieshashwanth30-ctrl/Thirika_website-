import React from 'react';
import { Metadata } from 'next';
import { getProducts, getSiteSettings } from '@/lib/db';
import ShopClient from './ShopClient';

export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return {
    title: `Shop Collections | ${settings.businessName}`,
    description: 'Browse antique jewellery, 1 gram gold jewellery, fragrant sambirani, hair extensions, and blouse stitching from Thirika Aura.',
  };
}

export default async function ShopPage({
  searchParams,
}: {
  searchParams?: { q?: string; category?: string };
}) {
  const [products, settings] = await Promise.all([
    getProducts({ publishedOnly: true }),
    getSiteSettings(),
  ]);

  return (
    <ShopClient
      initialProducts={products}
      settings={settings}
      initialSearch={searchParams?.q || ''}
      initialCategory={searchParams?.category as any}
    />
  );
}
