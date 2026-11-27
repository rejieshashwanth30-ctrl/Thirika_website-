'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  ShoppingBag, 
  Trash2, 
  ArrowRight, 
  ExternalLink, 
  ShieldAlert,
  ArrowLeft
} from 'lucide-react';
import { useCart } from '@/lib/CartContext';
import { useLanguage } from '@/locales/LanguageContext';
import { formatRupee, generateCartWhatsAppLink } from '@/lib/utils';

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, subtotal, itemCount } = useCart();
  const { t } = useLanguage();

  const phone = '9363578091'; // default, will fall back or sync with context
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://thirikaaura.com';

  const whatsAppUrl = generateCartWhatsAppLink({
    phone,
    items,
    subtotal,
    origin,
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="flex items-center justify-between mb-10 pb-5 border-b border-aura-border">
        <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-aura-textPrimary flex items-center gap-3">
          <ShoppingBag className="w-8 h-8 text-aura-goldDark" />
          <span>{t.cart.title}</span>
        </h1>
        <Link
          href="/shop"
          className="text-sm font-semibold text-aura-goldDark hover:underline flex items-center gap-1.5 tactile-button"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Continue Shopping</span>
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="bg-white rounded-2xl border border-aura-border p-12 text-center shadow-subtle max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-full bg-aura-accentBg mx-auto flex items-center justify-center text-aura-gold mb-4">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h2 className="font-serif text-xl font-bold text-aura-textPrimary mb-2">
            {t.cart.emptyTitle}
          </h2>
          <p className="text-xs sm:text-sm text-aura-textSecondary mb-6">
            {t.cart.emptySubtitle}
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 bg-aura-gold hover:bg-aura-goldDark text-white text-xs font-semibold rounded-full transition-colors shadow-subtle"
          >
            <span>{t.cart.startShopping}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, idx) => {
              const optionsString = item.selectedOptions && Object.keys(item.selectedOptions).length > 0
                ? Object.entries(item.selectedOptions).map(([k, v]) => `${k}: ${v}`).join(' • ')
                : null;

              return (
                <div
                  key={`${item.productId}-${idx}`}
                  className="p-4 bg-white rounded-xl border border-aura-border shadow-subtle flex gap-4 items-center justify-between"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="relative w-16 h-16 rounded-lg bg-aura-cream border border-aura-borderLight overflow-hidden flex-shrink-0">
                      {item.image ? (
                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-aura-gold/40 text-[10px] text-center font-serif">
                          TA
                        </div>
                      )}
                    </div>
                    <div className="min-w-0">
                      <Link
                        href={`/shop/${item.category}/${item.slug}`}
                        className="font-serif text-sm font-semibold text-aura-textPrimary hover:text-aura-goldDark transition-colors truncate block"
                      >
                        {item.name}
                      </Link>
                      {optionsString && (
                        <p className="text-[11px] text-aura-textMuted mt-0.5">{optionsString}</p>
                      )}
                      <span className="text-xs font-bold text-aura-goldDark mt-1 block">
                        {formatRupee(item.price)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-aura-border rounded-full bg-aura-cream text-xs">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.productId, item.quantity - 1, item.selectedOptions)}
                        className="px-2.5 py-1 text-aura-textSecondary hover:text-aura-textPrimary"
                      >
                        -
                      </button>
                      <span className="px-2 font-medium">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.productId, item.quantity + 1, item.selectedOptions)}
                        className="px-2.5 py-1 text-aura-textSecondary hover:text-aura-textPrimary"
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(item.productId, item.selectedOptions)}
                      className="text-aura-textMuted hover:text-red-600 transition-colors p-1"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}

            <div className="pt-2">
              <button
                type="button"
                onClick={clearCart}
                className="text-xs text-aura-textMuted hover:text-aura-textPrimary underline"
              >
                {t.cart.clearCart}
              </button>
            </div>
          </div>

          {/* Cart Summary & WhatsApp CTA */}
          <div className="bg-white rounded-2xl border border-aura-border p-6 shadow-subtle h-fit space-y-5">
            <h2 className="font-serif text-base font-bold text-aura-textPrimary pb-3 border-b border-aura-borderLight">
              Order Summary
            </h2>

            <div className="flex items-center justify-between text-sm">
              <span className="text-aura-textSecondary">{t.cart.itemsCount.replace('{count}', String(itemCount))}</span>
              <span className="font-serif font-bold text-aura-textPrimary">{formatRupee(subtotal)}</span>
            </div>

            <div className="p-3.5 bg-amber-50/70 border border-amber-200/60 rounded-xl text-xs text-amber-900/80 leading-relaxed">
              <p className="font-semibold text-amber-900 mb-1">How WhatsApp Ordering Works:</p>
              <p>{t.cart.shippingNote}</p>
            </div>

            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-emerald-700 hover:bg-emerald-800 text-white rounded-full font-semibold text-sm transition-all shadow-subtle hover:shadow-card"
            >
              <span>{t.cart.orderOnWhatsApp}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
