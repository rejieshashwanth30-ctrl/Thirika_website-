'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag, MessageCircle } from 'lucide-react';
import { Product } from '@/types';
import { formatRupee, generateSingleProductWhatsAppLink } from '@/lib/utils';
import { useCart } from '@/lib/CartContext';
import { useLanguage } from '@/locales/LanguageContext';

interface ProductCardProps {
  product: Product;
  whatsAppNumber: string;
}

export default function ProductCard({ product, whatsAppNumber }: ProductCardProps) {
  const { addItem } = useCart();
  const { t } = useLanguage();

  const primaryImage = product.images && product.images.length > 0 ? product.images[0] : null;
  const origin = typeof window !== 'undefined' ? window.location.origin : (process.env.NEXT_PUBLIC_SITE_URL || 'https://thirikaaura.com');
  const productUrl = `${origin}/shop/${product.category}/${product.slug}`;

  const whatsAppOrderLink = generateSingleProductWhatsAppLink({
    phone: whatsAppNumber,
    productName: product.name,
    price: product.price,
    quantity: 1,
    productUrl,
  });

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      category: product.category,
      price: product.price,
      quantity: 1,
      selectedOptions: {},
      image: primaryImage?.url,
    });
  };

  return (
    <div className="group bg-white rounded-2xl border border-aura-border overflow-hidden tactile-card hover:shadow-card hover:border-aura-gold/50 flex flex-col justify-between h-full transition-all">
      {/* Image Container with generous vertical ratio */}
      <Link 
        href={`/shop/${product.category}/${product.slug}`} 
        className="block relative aspect-[4/5] bg-aura-cream overflow-hidden border-b border-aura-borderLight"
      >
        {primaryImage ? (
          <Image
            src={primaryImage.url}
            alt={primaryImage.altText || product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
          />
        ) : (
          /* Tasteful, intentional placeholder for pending photography */
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-aura-cream to-aura-accentBg/60 text-aura-textMuted">
            <div className="w-16 h-16 rounded-full border border-aura-gold/30 flex items-center justify-center mb-3 bg-white/80 shadow-subtle group-hover:scale-105 transition-transform">
              <span className="font-serif text-xl text-aura-gold font-semibold">TA</span>
            </div>
            <span className="font-serif text-sm text-aura-textSecondary font-semibold">
              Thirika Aura Original
            </span>
            <span className="text-xs text-aura-textMuted mt-1">
              Photography updating soon
            </span>
          </div>
        )}

        {/* Featured Signature Badge */}
        {product.isFeatured && (
          <span className="absolute top-3 left-3 bg-aura-gold text-white text-[11px] uppercase tracking-wider font-semibold px-3 py-1 rounded-full shadow-sm">
            {t.shop.featuredBadge}
          </span>
        )}

        {/* Stock Status Badge */}
        {!product.inStock && (
          <span className="absolute top-3 right-3 bg-neutral-900/85 text-neutral-200 text-xs font-medium px-2.5 py-1 rounded backdrop-blur-sm">
            {t.shop.outOfStock}
          </span>
        )}
      </Link>

      {/* Info Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-xs uppercase tracking-[0.18em] text-aura-gold font-semibold block mb-1.5">
            {product.category === 'antique-jewellery'
              ? 'Antique Jewellery'
              : product.category === 'one-gram-gold' || product.category === 'jewellery'
              ? '1 Gram Gold Jewellery'
              : product.category === 'hair-extensions'
              ? 'Hair Extensions'
              : product.category === 'aari-work'
              ? 'Aari Work'
              : product.category === 'blouse-stitching'
              ? 'Blouse Stitching'
              : product.category === 'pooja-things' || product.category === 'sambirani'
              ? 'Poooja Things'
              : 'Thirika Aura'}
          </span>
          <Link
            href={`/shop/${product.category}/${product.slug}`}
            className="font-serif text-base sm:text-[17px] font-bold text-aura-textPrimary hover:text-aura-goldDark transition-colors line-clamp-2 leading-snug"
          >
            {product.name}
          </Link>
        </div>

        <div className="mt-5 pt-3.5 border-t border-aura-borderLight flex items-center justify-between">
          <div>
            <span className="text-[11px] text-aura-textMuted block font-medium">Price</span>
            <span className="font-serif text-lg sm:text-xl font-bold text-aura-textPrimary">
              {formatRupee(product.price)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Add to Cart quick button */}
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="p-2.5 rounded-full border border-aura-border bg-aura-cream hover:bg-aura-accentBg text-aura-textPrimary hover:border-aura-gold disabled:opacity-40 disabled:cursor-not-allowed transition-colors tactile-button shadow-subtle"
              title={t.shop.addToCart}
              aria-label={t.shop.addToCart}
            >
              <ShoppingBag className="w-4 h-4 text-aura-goldDark" />
            </button>

            {/* Direct WhatsApp Order button */}
            <a
              href={whatsAppOrderLink}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white transition-colors shadow-subtle tactile-button"
              title={t.shop.orderOnWhatsApp}
              aria-label={t.shop.orderOnWhatsApp}
            >
              <MessageCircle className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
