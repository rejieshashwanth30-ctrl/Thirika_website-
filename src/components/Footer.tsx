'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { PhoneCall, Youtube, MessageCircle } from 'lucide-react';
import { useLanguage } from '@/locales/LanguageContext';
import { SiteSettings } from '@/types';

interface FooterProps {
  settings: SiteSettings;
}

export default function Footer({ settings }: FooterProps) {
  const pathname = usePathname();

  // If on admin routes, do not render storefront footer
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();
  const whatsAppNumber = settings.whatsAppNumber || '9363578091';
  const youtubeUrl = settings.youtubeUrl || 'https://youtube.com/@thirikaaura?si=py1T0u6R2CHd42Mo';

  return (
    <footer className="bg-[#211C19] text-aura-cream/90 pt-10 sm:pt-14 pb-8 sm:pb-10 border-t border-aura-gold/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 pb-8 sm:pb-10 border-b border-white/10">
          
          {/* Brand Column (Full width on mobile, 4 cols on desktop) */}
          <div className="col-span-2 lg:col-span-4 flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <div className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-full overflow-hidden border border-aura-gold/40 bg-white p-0.5 shadow-subtle flex-shrink-0">
                <Image
                  src="/images/thirika-aura-logo.jpg"
                  alt="Thirika Aura Logo"
                  width={44}
                  height={44}
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <div>
                <span className="font-serif text-base sm:text-lg tracking-[0.12em] text-white font-semibold block leading-tight">
                  THIRIKA AURA
                </span>
                <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-aura-goldLight">
                  EST. 2026
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-aura-cream/75 leading-relaxed max-w-sm mt-0.5">
              Antique jewellery, 1 gram gold jewellery, hair extensions, aari work, blouse stitching, and poooja things.
            </p>

            {/* Direct WhatsApp Callout */}
            <div className="pt-1">
              <a
                href={`https://wa.me/91${whatsAppNumber}?text=${encodeURIComponent('Hi Thirika Aura, I am reaching out from your website.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-800/80 hover:bg-emerald-700 text-emerald-100 border border-emerald-500/40 rounded-full text-xs font-medium transition-all tactile-button"
              >
                <PhoneCall className="w-3.5 h-3.5 text-emerald-300" />
                <span>+91 {whatsAppNumber} (WhatsApp)</span>
              </a>
            </div>
          </div>

          {/* 6 Categories in Exact Required Order (1 col on mobile, 3 on desktop) */}
          <div className="col-span-1 lg:col-span-3">
            <h3 className="font-serif text-xs uppercase tracking-wider text-aura-goldLight font-semibold mb-3">
              Shop Categories
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-aura-cream/80">
              <li>
                <Link href="/shop/antique-jewellery" className="hover:text-aura-goldLight transition-colors">
                  Antique Jewellery
                </Link>
              </li>
              <li>
                <Link href="/shop/one-gram-gold" className="hover:text-aura-goldLight transition-colors">
                  1 Gram Gold Jewellery
                </Link>
              </li>
              <li>
                <Link href="/shop/hair-extensions" className="hover:text-aura-goldLight transition-colors">
                  Hair Extensions
                </Link>
              </li>
              <li>
                <Link href="/shop/aari-work" className="hover:text-aura-goldLight transition-colors">
                  Aari Work
                </Link>
              </li>
              <li>
                <Link href="/stitching" className="hover:text-aura-goldLight transition-colors">
                  Blouse Stitching
                </Link>
              </li>
              <li>
                <Link href="/shop/pooja-things" className="hover:text-aura-goldLight transition-colors">
                  Poooja Things
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links & Help (1 col on mobile, 3 on desktop) */}
          <div className="col-span-1 lg:col-span-3">
            <h3 className="font-serif text-xs uppercase tracking-wider text-aura-goldLight font-semibold mb-3">
              Useful Links
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-aura-cream/80">
              <li>
                <Link href="/about" className="hover:text-aura-goldLight transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="hover:text-aura-goldLight transition-colors">
                  Reviews & Ratings
                </Link>
              </li>
              <li>
                <Link href="/stitching" className="hover:text-aura-goldLight transition-colors">
                  Blouse Stitching Inquiry
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-aura-goldLight transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-aura-goldLight transition-colors">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Official Media & Admin Link (Full width on mobile, 2 cols on desktop) */}
          <div className="col-span-2 lg:col-span-2 flex flex-col gap-2.5">
            <h3 className="font-serif text-xs uppercase tracking-wider text-aura-goldLight font-semibold mb-1">
              Official Media
            </h3>
            <p className="text-xs text-aura-cream/70 leading-relaxed">
              Watch product videos and displays on YouTube.
            </p>
            <a
              href={youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-red-950/70 hover:bg-red-900 border border-red-700/50 rounded-full text-xs font-medium text-red-100 transition-colors w-fit tactile-button"
            >
              <Youtube className="w-3.5 h-3.5 text-red-400" />
              <span>Visit YouTube</span>
            </a>

            <div className="pt-1">
              <Link
                href="/admin"
                className="text-[11px] text-aura-cream/40 hover:text-aura-cream/80 transition-colors underline decoration-dotted"
              >
                Owner Administration
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-aura-cream/60 gap-3">
          <p>
            © {currentYear} {settings.businessName}. All rights reserved.
          </p>
          <p className="text-[11px] text-aura-cream/40">
            Tamil Nadu, India
          </p>
        </div>
      </div>
    </footer>
  );
}
