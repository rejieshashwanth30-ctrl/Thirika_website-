import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { 
  ArrowLeft, 
  ShoppingBag, 
  MessageCircle, 
  ShieldCheck, 
  Truck, 
  RotateCcw,
  Sparkles,
  Share2
} from 'lucide-react';
import { getProductBySlug, getSiteSettings, getProductReviews } from '@/lib/db';
import { formatRupee, generateSingleProductWhatsAppLink } from '@/lib/utils';
import ProductDetailClient from './ProductDetailClient';
import ReviewSection from '@/components/ReviewSection';

interface Props {
  params: { category: string; slug: string };
}

export const revalidate = 0;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [product, settings] = await Promise.all([
    getProductBySlug(params.slug),
    getSiteSettings(),
  ]);

  if (!product) {
    return { title: 'Product Not Found | Thirika Aura' };
  }

  const title = `${product.name} | ${settings.businessName}`;
  const description = product.description || `${product.name} from Thirika Aura. Order directly via WhatsApp.`;
  const primaryImage = product.images?.[0]?.url || '/images/thirika-aura-logo.jpg';

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [{ url: primaryImage, alt: product.name }],
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const [product, settings, reviews] = await Promise.all([
    getProductBySlug(params.slug),
    getSiteSettings(),
    getProductReviews(), // will filter by productId
  ]);

  if (!product || (!product.isPublished)) {
    notFound();
  }

  const productReviews = reviews.filter((r) => r.productId === product.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Breadcrumb Navigation */}
      <nav className="mb-8 flex items-center gap-2 text-sm text-aura-textSecondary">
        <Link href="/" className="hover:text-aura-textPrimary transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-aura-textPrimary transition-colors">
          Shop
        </Link>
        <span>/</span>
        <Link
          href={`/shop/${product.category}`}
          className="hover:text-aura-textPrimary transition-colors"
        >
          {product.category === 'antique-jewellery'
            ? 'Antique Jewellery'
            : product.category === 'one-gram-gold' || product.category === 'jewellery'
            ? '1 Gram Gold Jewellery'
            : product.category === 'hair-extensions'
            ? 'Hair Extensions'
            : product.category === 'sambirani'
            ? 'Sambirani'
            : 'Blouse Stitching'}
        </Link>
        <span>/</span>
        <span className="text-aura-textPrimary font-medium truncate max-w-sm">
          {product.name}
        </span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 pb-16">
        {/* Interactive Client Component for Gallery, Options Selection, Qty, Add to Cart & WhatsApp */}
        <ProductDetailClient
          product={product}
          whatsAppNumber={settings.whatsAppNumber || '9363578091'}
        />
      </div>

      {/* Product Reviews & Moderated Ratings */}
      <div className="border-t border-aura-border pt-12">
        <ReviewSection
          productId={product.id}
          initialReviews={productReviews}
        />
      </div>
    </div>
  );
}
