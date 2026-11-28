'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { X, Trash2, ArrowRight, ShoppingBag, ExternalLink, ShieldAlert } from 'lucide-react';
import { useCart } from '@/lib/CartContext';
import { useLanguage } from '@/locales/LanguageContext';
import { formatRupee, generateCartWhatsAppLink } from '@/lib/utils';
import { SiteSettings } from '@/types';

interface CartDrawerProps {
  settings: SiteSettings;
}

export default function CartDrawer({ settings }: CartDrawerProps) {
  const pathname = usePathname();
  const { items, removeItem, updateQuantity, clearCart, subtotal, itemCount, isOpen, setIsOpen } = useCart();
  const { t } = useLanguage();

  if (pathname?.startsWith('/admin') || !isOpen) return null;

  const phone = settings.whatsAppNumber || '9363578091';
  const origin = typeof window !== 'undefined' ? window.location.origin : (process.env.NEXT_PUBLIC_SITE_URL || 'https://thirikaaura.com');

  const whatsAppUrl = generateCartWhatsAppLink({
    phone,
    items,
    subtotal,
    origin,
  });

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-aura-ivory border-l border-aura-border shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-5 border-b border-aura-border bg-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-aura-goldDark" />
              <h2 className="font-serif text-lg font-semibold text-aura-textPrimary">
                {t.cart.title}
              </h2>
              <span className="text-xs bg-aura-cream text-aura-goldDark px-2 py-0.5 rounded-full font-medium border border-aura-border">
                {itemCount}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-full text-aura-textMuted hover:text-aura-textPrimary hover:bg-aura-accentBg transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-aura-textMuted">
                <div className="w-16 h-16 rounded-full bg-aura-accentBg flex items-center justify-center mb-4 text-aura-gold">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-base font-medium text-aura-textPrimary mb-1">
                  {t.cart.emptyTitle}
                </h3>
                <p className="text-xs text-aura-textSecondary mb-6 max-w-xs">
                  {t.cart.emptySubtitle}
                </p>
                <Link
                  href="/shop"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-aura-gold text-white text-xs font-semibold rounded-full hover:bg-aura-goldDark transition-colors shadow-subtle"
                >
                  {t.cart.startShopping}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ) : (
              items.map((item, idx) => {
                const optionsString = item.selectedOptions && Object.keys(item.selectedOptions).length > 0
                  ? Object.entries(item.selectedOptions).map(([k, v]) => `${k}: ${v}`).join(' • ')
                  : null;

                return (
                  <div
                    key={`${item.productId}-${idx}`}
                    className="p-3.5 bg-white rounded-lg border border-aura-border shadow-subtle flex gap-3.5 items-start"
                  >
                    {/* Thumbnail */}
                    <div className="relative w-16 h-16 rounded bg-aura-cream border border-aura-borderLight overflow-hidden flex-shrink-0">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-aura-gold/40 text-[10px] text-center p-1 font-serif">
                          No Photo
                        </div>
                      )}
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/shop/${item.category}/${item.slug}`}
                        onClick={() => setIsOpen(false)}
                        className="font-serif text-sm font-semibold text-aura-textPrimary hover:text-aura-goldDark transition-colors line-clamp-1"
                      >
                        {item.name}
                      </Link>

                      {optionsString && (
                        <p className="text-[11px] text-aura-textMuted mt-0.5 line-clamp-1">
                          {optionsString}
                        </p>
                      )}

                      <div className="mt-1 flex items-baseline gap-2">
                        <span className="text-xs font-bold text-aura-goldDark">
                          {formatRupee(item.price)}
                        </span>
                        <span className="text-[10px] text-aura-textMuted">
                          each
                        </span>
                      </div>

                      {/* Quantity & Delete Controls */}
                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center border border-aura-border rounded-full bg-aura-cream text-xs">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.productId, item.quantity - 1, item.selectedOptions)}
                            className="px-2.5 py-0.5 text-aura-textSecondary hover:text-aura-textPrimary transition-colors"
                            aria-label="Decrease quantity"
                          >
                            -
                          </button>
                          <span className="px-2 font-medium text-aura-textPrimary">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.productId, item.quantity + 1, item.selectedOptions)}
                            className="px-2.5 py-0.5 text-aura-textSecondary hover:text-aura-textPrimary transition-colors"
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.productId, item.selectedOptions)}
                          className="text-aura-textMuted hover:text-red-600 transition-colors p-1"
                          aria-label={t.cart.remove}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer Subtotal & WhatsApp Action */}
          {items.length > 0 && (
            <div className="p-5 border-t border-aura-border bg-white space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-aura-textSecondary font-medium">
                  {t.cart.subtotal}
                </span>
                <span className="font-serif text-lg font-bold text-aura-textPrimary">
                  {formatRupee(subtotal)}
                </span>
              </div>

              <div className="p-3 bg-amber-50/60 rounded-lg border border-amber-200/50 text-[11px] text-amber-900/80 leading-relaxed">
                <p className="flex items-start gap-1.5">
                  <span className="text-amber-700 font-bold">•</span>
                  <span>{t.cart.shippingNote}</span>
                </p>
              </div>

              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-emerald-700 hover:bg-emerald-800 text-white rounded-full font-semibold text-sm transition-all shadow-subtle hover:shadow-card tactile-button"
              >
                <span>{t.cart.orderOnWhatsApp}</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <div className="flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-aura-textMuted hover:text-aura-textPrimary transition-colors underline"
                >
                  {t.cart.clearCart}
                </button>
                <Link
                  href="/shop"
                  onClick={() => setIsOpen(false)}
                  className="text-aura-goldDark hover:underline font-medium"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
