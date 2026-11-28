import React from 'react';
import { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { getProducts, getSiteSettings } from '@/lib/db';
import { ProductCategory } from '@/types';
import ShopClient from '../ShopClient';

const VALID_CATEGORIES: string[] = [
  'antique-jewellery',
  'one-gram-gold',
  'jewellery', // legacy support
  'hair-extensions',
  'aari-work',
  'blouse-stitching',
  'pooja-things',
  'sambirani', // legacy support
];

const CATEGORY_NAMES: Record<string, string> = {
  'antique-jewellery': 'Antique Jewellery',
  'one-gram-gold': '1 Gram Gold Jewellery',
  'jewellery': '1 Gram Gold Jewellery',
  'hair-extensions': 'Hair Extensions',
  'aari-work': 'Aari Work',
  'blouse-stitching': 'Blouse Stitching',
  'pooja-things': 'Poooja Things',
  'sambirani': 'Poooja Things',
};

interface Props {
  params: { category: string };
}

export const revalidate = 0;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const settings = await getSiteSettings();
  const categoryName = CATEGORY_NAMES[params.category] || params.category;
  return {
    title: `${categoryName} | ${settings.businessName}`,
    description: `Browse ${categoryName} from Thirika Aura. Message us on WhatsApp to order or enquire.`,
  };
}

export default async function CategoryPage({ params }: Props) {
  // Gracefully redirect legacy sambirani to pooja-things
  if (params.category === 'sambirani') {
    redirect('/shop/pooja-things');
  }

  if (!VALID_CATEGORIES.includes(params.category)) {
    notFound();
  }

  const [products, settings] = await Promise.all([
    getProducts({ publishedOnly: true, category: params.category }),
    getSiteSettings(),
  ]);

  return (
    <ShopClient
      initialProducts={products}
      settings={settings}
      initialCategory={params.category as ProductCategory}
    />
  );
}
