'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PhoneCall, Youtube, MessageCircle } from 'lucide-react';
import { useLanguage } from '@/locales/LanguageContext';
import { SiteSettings } from '@/types';

interface FooterProps {
  settings: SiteSettings;
}

export default function Footer({ settings }: FooterProps) {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();
  const whatsAppNumber = settings.whatsAppNumber || '9363578091';
  const youtubeUrl = settings.youtubeUrl || 'https://youtube.com/@thirikaaura?si=py1T0u6R2CHd42Mo';

  return (
    <footer className="bg-[#211C19] text-aura-cream/90 pt-16 pb-12 border-t border-aura-gold/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Column (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden border border-aura-gold/40 bg-white p-0.5 shadow-subtle flex-shrink-0">
                <Image
                  src="/images/thirika-aura-logo.jpg"
                  alt="Thirika Aura Logo"
                  width={48}
                  height={48}
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <div>
                <span className="font-serif text-lg sm:text-xl tracking-[0.12em] text-white font-semibold block">
                  THIRIKA AURA
                </span>
                <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-aura-goldLight">
                  EST. 2026 • BOUTIQUE
                </span>
              </div>
            </div>

            <p className="text-sm text-aura-cream/75 leading-relaxed max-w-md mt-1">
              Thirika Aura offers antique jewellery, 1 gram gold jewellery, fragrant sambirani, hair extensions, and blouse stitching with direct WhatsApp ordering.
            </p>

            {/* Direct WhatsApp Callout */}
            <div className="pt-2">
              <a
                href={`https://wa.me/91${whatsAppNumber}?text=${encodeURIComponent('Hi Thirika Aura, I am reaching out from your website.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-emerald-800/80 hover:bg-emerald-700 text-emerald-100 border border-emerald-500/40 rounded-full text-xs sm:text-sm font-medium transition-all tactile-button"
              >
                <PhoneCall className="w-4 h-4 text-emerald-300" />
                <span>+91 {whatsAppNumber} (WhatsApp)</span>
              </a>
            </div>
          </div>

          {/* 5 Categories in Exact Required Order (3 cols) */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-sm uppercase tracking-wider text-aura-goldLight font-semibold mb-4">
              Categories
            </h3>
            <ul className="space-y-2.5 text-sm text-aura-cream/80">
              <li>
                <Link href="/shop/antique-jewellery" className="hover:text-aura-goldLight transition-colors">
                  1. Antique Jewellery
                </Link>
              </li>
              <li>
                <Link href="/shop/one-gram-gold" className="hover:text-aura-goldLight transition-colors">
                  2. 1 Gram Gold Jewellery
                </Link>
              </li>
              <li>
                <Link href="/shop/hair-extensions" className="hover:text-aura-goldLight transition-colors">
                  3. Hair Extensions
                </Link>
              </li>
              <li>
                <Link href="/shop/sambirani" className="hover:text-aura-goldLight transition-colors">
                  4. Sambirani
                </Link>
              </li>
              <li>
                <Link href="/stitching" className="hover:text-aura-goldLight transition-colors">
                  5. Blouse Stitching
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links & Help (2 cols) */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-sm uppercase tracking-wider text-aura-goldLight font-semibold mb-4">
              Customer Help
            </h3>
            <ul className="space-y-2.5 text-sm text-aura-cream/80">
              <li>
                <Link href="/about" className="hover:text-aura-goldLight transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="hover:text-aura-goldLight transition-colors">
                  Reviews
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-aura-goldLight transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/delivery" className="hover:text-aura-goldLight transition-colors">
                  Shipping & Delivery
                </Link>
              </li>
              <li>
                <Link href="/return-policy" className="hover:text-aura-goldLight transition-colors">
                  Returns & Exchanges
                </Link>
              </li>
            </ul>
          </div>

          {/* Official Media & Admin Link (2 cols) */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="font-serif text-sm uppercase tracking-wider text-aura-goldLight font-semibold mb-1">
              Official Media
            </h3>
            <p className="text-xs sm:text-sm text-aura-cream/70 leading-relaxed">
              Watch product videos and displays on our official YouTube channel.
            </p>
            <a
              href={youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-red-950/70 hover:bg-red-900 border border-red-700/50 rounded-full text-xs sm:text-sm font-medium text-red-100 transition-colors w-fit tactile-button"
            >
              <Youtube className="w-4 h-4 text-red-400" />
              <span>Visit YouTube</span>
            </a>

            <div className="pt-2">
              <Link
                href="/admin"
                className="text-xs text-aura-cream/40 hover:text-aura-cream/80 transition-colors underline decoration-dotted"
              >
                Owner Administration
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs sm:text-sm text-aura-cream/60 gap-4">
          <p>
            © {currentYear} {settings.businessName}. All rights reserved.
          </p>
          <p className="text-xs text-aura-cream/40">
            Tamil Nadu, India
          </p>
        </div>
      </div>
    </footer>
  );
}
