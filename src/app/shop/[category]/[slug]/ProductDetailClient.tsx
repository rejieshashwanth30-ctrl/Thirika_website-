'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { 
  ShoppingBag, 
  MessageCircle, 
  ShieldCheck, 
  Truck, 
  Check, 
  Sparkles,
  Info
} from 'lucide-react';
import { Product } from '@/types';
import { formatRupee, generateSingleProductWhatsAppLink } from '@/lib/utils';
import { useCart } from '@/lib/CartContext';
import { useLanguage } from '@/locales/LanguageContext';

interface Props {
  product: Product;
  whatsAppNumber: string;
}

export default function ProductDetailClient({ product, whatsAppNumber }: Props) {
  const { addItem } = useCart();
  const { t } = useLanguage();

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    if (product.options && product.options.length > 0) {
      product.options.forEach((opt) => {
        if (opt.values && opt.values.length > 0) {
          initial[opt.name] = opt.values[0];
        }
      });
    }
    return initial;
  });
  const [addedMessage, setAddedMessage] = useState(false);

  const images = product.images || [];
  const currentImage = images[selectedImageIndex] || null;

  const origin = typeof window !== 'undefined' ? window.location.origin : (process.env.NEXT_PUBLIC_SITE_URL || 'https://thirikaaura.com');
  const productUrl = `${origin}/shop/${product.category}/${product.slug}`;

  const whatsAppOrderLink = generateSingleProductWhatsAppLink({
    phone: whatsAppNumber,
    productName: product.name,
    price: product.price,
    quantity,
    selectedOptions,
    productUrl,
  });

  const handleOptionChange = (optionName: string, value: string) => {
    setSelectedOptions((prev) => ({ ...prev, [optionName]: value }));
  };

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      category: product.category,
      price: product.price,
      quantity,
      selectedOptions,
      image: currentImage?.url,
    });
    setAddedMessage(true);
    setTimeout(() => setAddedMessage(false), 3000);
  };

  return (
    <>
      {/* Left: Gallery */}
      <div className="space-y-4">
        {/* Main Image */}
        <div className="relative aspect-square rounded-2xl bg-white border border-aura-border overflow-hidden shadow-card">
          {currentImage ? (
            <Image
              src={currentImage.url}
              alt={currentImage.altText || product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain p-2"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-aura-cream to-aura-accentBg/60 text-aura-textMuted">
              <div className="w-20 h-20 rounded-full border border-aura-gold/30 flex items-center justify-center mb-3 bg-white/70">
                <span className="font-serif text-2xl text-aura-gold">TA</span>
              </div>
              <span className="font-serif text-base text-aura-textSecondary font-semibold">
                Thirika Aura Original
              </span>
              <span className="text-xs text-aura-textMuted mt-1">
                Carefully finished piece
              </span>
            </div>
          )}

          {product.isFeatured && (
            <span className="absolute top-4 left-4 bg-aura-gold text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider shadow">
              Signature Piece
            </span>
          )}
        </div>

        {/* Thumbnail Navigation */}
        {images.length > 1 && (
          <div className="flex gap-3 overflow-x-auto pb-2">
            {images.map((img, idx) => (
              <button
                key={img.id || idx}
                type="button"
                onClick={() => setSelectedImageIndex(idx)}
                className={`relative w-20 h-20 rounded-lg overflow-hidden border-2 bg-white flex-shrink-0 transition-all ${
                  selectedImageIndex === idx
                    ? 'border-aura-gold shadow-subtle'
                    : 'border-aura-border opacity-70 hover:opacity-100'
                }`}
                aria-label={`View photo ${idx + 1}`}
              >
                <Image
                  src={img.url}
                  alt={img.altText || `${product.name} ${idx + 1}`}
                  fill
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Right: Product Details & Purchase Actions */}
      <div className="flex flex-col justify-between space-y-6">
        <div>
          <span className="text-xs uppercase tracking-[0.2em] text-aura-gold font-semibold block mb-2">
            {product.category === 'antique-jewellery'
              ? 'Antique Jewellery'
              : product.category === 'one-gram-gold' || product.category === 'jewellery'
              ? '1 Gram Gold Jewellery'
              : product.category === 'hair-extensions'
              ? 'Hair Extensions'
              : product.category === 'sambirani'
              ? 'Sambirani'
              : 'Blouse Stitching'}
          </span>

          <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-aura-textPrimary leading-tight mb-4">
            {product.name}
          </h1>

          <div className="flex items-baseline gap-4 mb-6">
            <span className="font-serif text-2xl sm:text-3xl font-bold text-aura-textPrimary">
              {formatRupee(product.price)}
            </span>
            <span className="text-xs text-aura-textMuted">
              Taxes included • Free inquiry & WhatsApp consultation
            </span>
          </div>

          {/* Availability Status */}
          <div className="mb-6 flex items-center gap-2">
            <span
              className={`inline-block w-2.5 h-2.5 rounded-full ${
                product.inStock ? 'bg-emerald-600' : 'bg-red-500'
              }`}
            />
            <span className="text-xs font-semibold text-aura-textSecondary">
              {product.inStock ? t.shop.inStock : t.shop.outOfStock}
            </span>
          </div>

          {/* Owner-Defined Options (e.g. Color/Design, Length/Shade, Pack Size) */}
          {product.options && product.options.length > 0 && (
            <div className="space-y-4 mb-6 pt-4 border-t border-aura-borderLight">
              {product.options.map((opt) => (
                <div key={opt.name}>
                  <label className="block text-xs font-semibold text-aura-textSecondary uppercase tracking-wider mb-2">
                    {opt.name}: <span className="text-aura-textPrimary normal-case font-normal">{selectedOptions[opt.name]}</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {opt.values.map((val) => {
                      const isSelected = selectedOptions[opt.name] === val;
                      return (
                        <button
                          key={val}
                          type="button"
                          onClick={() => handleOptionChange(opt.name, val)}
                          className={`px-4 py-2 rounded-lg text-xs font-medium border transition-all ${
                            isSelected
                              ? 'border-aura-gold bg-aura-accentBg text-aura-goldDark shadow-subtle'
                              : 'border-aura-border bg-white text-aura-textSecondary hover:border-aura-gold/50'
                          }`}
                        >
                          {val}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Quantity Selector */}
          <div className="mb-6">
            <label className="block text-xs font-semibold text-aura-textSecondary uppercase tracking-wider mb-2">
              {t.product.quantity}
            </label>
            <div className="flex items-center border border-aura-border rounded-lg bg-white w-fit">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3.5 py-1.5 text-aura-textSecondary hover:text-aura-textPrimary transition-colors"
                aria-label="Decrease quantity"
              >
                -
              </button>
              <span className="px-4 py-1.5 text-xs font-bold text-aura-textPrimary">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity(quantity + 1)}
                className="px-3.5 py-1.5 text-aura-textSecondary hover:text-aura-textPrimary transition-colors"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          {/* Purchase Actions */}
          <div className="space-y-3 pt-2">
            {/* Primary Order on WhatsApp Action */}
            <a
              href={whatsAppOrderLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2.5 py-3.5 px-6 bg-emerald-700 hover:bg-emerald-800 text-white rounded-full font-semibold text-sm transition-all shadow-subtle hover:shadow-card tactile-button"
            >
              <MessageCircle className="w-5 h-5" />
              <span>{t.product.orderWhatsApp}</span>
            </a>

            {/* Add to Cart Action */}
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-6 bg-aura-ivory hover:bg-aura-accentBg border border-aura-border hover:border-aura-gold text-aura-textPrimary rounded-full font-semibold text-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-subtle tactile-button"
            >
              <ShoppingBag className="w-4 h-4 text-aura-goldDark" />
              <span>{addedMessage ? t.product.addedToCart : t.product.addToCart}</span>
            </button>

            <p className="text-[11px] text-aura-textMuted text-center flex items-center justify-center gap-1.5 pt-1">
              <Info className="w-3.5 h-3.5 text-aura-gold" />
              <span>{t.product.whatsAppDirectNote}</span>
            </p>
          </div>

          {/* Description */}
          {product.description && (
            <div className="mt-8 pt-6 border-t border-aura-border">
              <h2 className="font-serif text-sm font-semibold uppercase tracking-wider text-aura-textPrimary mb-3">
                {t.product.description}
              </h2>
              <p className="text-xs sm:text-sm text-aura-textSecondary leading-relaxed whitespace-pre-line">
                {product.description}
              </p>
            </div>
          )}

          {/* Trust Guarantees */}
          <div className="mt-8 pt-6 border-t border-aura-border grid grid-cols-2 gap-4 text-xs text-aura-textSecondary">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-aura-goldDark flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-aura-textPrimary block">Verified Quality</span>
                <span className="text-[11px] text-aura-textMuted">Carefully inspected before dispatch</span>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Truck className="w-4 h-4 text-aura-goldDark flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-aura-textPrimary block">Pan-India Delivery</span>
                <span className="text-[11px] text-aura-textMuted">Coordinated seamlessly on WhatsApp</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
