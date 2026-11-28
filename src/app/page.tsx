import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  ArrowRight, 
  Sparkles, 
  MessageCircle, 
  Scissors, 
  Flame, 
  Crown, 
  Star,
  CheckCircle2,
  Gem,
  Layers,
  HeartHandshake
} from 'lucide-react';
import { getProducts, getSiteSettings, getProductReviews } from '@/lib/db';
import ProductCard from '@/components/ProductCard';
import YouTubeBanner from '@/components/YouTubeBanner';
import OpeningIntro from '@/components/OpeningIntro';
import RevealOnScroll from '@/components/RevealOnScroll';

export const revalidate = 0;

export default async function HomePage() {
  const [products, settings, reviews] = await Promise.all([
    getProducts({ publishedOnly: true }),
    getSiteSettings(),
    getProductReviews(undefined, { approvedOnly: true }),
  ]);

  const whatsAppNumber = settings.whatsAppNumber || '9363578091';
  const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 8);
  const displayProducts = featuredProducts.length > 0 ? featuredProducts : products.slice(0, 8);
  const approvedReviews = reviews.slice(0, 3);

  // 6 Categories in the exact required order
  const categories = [
    {
      id: 'antique-jewellery',
      number: '01',
      name: 'Antique Jewellery',
      nameTa: 'ஆண்டிக் நகைகள்',
      description: 'Traditional designs with rich antique finish for weddings, festivals, and family celebrations.',
      icon: Gem,
      href: '/shop/antique-jewellery',
      delay: '1' as const,
    },
    {
      id: 'one-gram-gold',
      number: '02',
      name: '1 Gram Gold Jewellery',
      nameTa: '1 கிராம் தங்க நகைகள்',
      description: 'Micro-plated daily wear and festive jewellery that gives you the warm look of gold.',
      icon: Crown,
      href: '/shop/one-gram-gold',
      delay: '2' as const,
    },
    {
      id: 'hair-extensions',
      number: '03',
      name: 'Hair Extensions',
      nameTa: 'ஹேர் எக்ஸ்டென்ஷன்ஸ்',
      description: 'Natural-texture hair extensions for extra length, volume, and bridal hairstyles.',
      icon: Layers,
      href: '/shop/hair-extensions',
      delay: '3' as const,
    },
    {
      id: 'aari-work',
      number: '04',
      name: 'Aari Work',
      nameTa: 'ஆரி வேலைப்பாடு',
      description: 'Intricate hand embroidery and bridal aari design work customized to your attire.',
      icon: Sparkles,
      href: '/shop/aari-work',
      delay: '4' as const,
    },
    {
      id: 'blouse-stitching',
      number: '05',
      name: 'Blouse Stitching',
      nameTa: 'பிளவுஸ் தையல்',
      description: 'Tailored blouse stitching with custom necklines, bridal work, and your exact measurements.',
      icon: Scissors,
      href: '/stitching',
      delay: '1' as const,
    },
    {
      id: 'pooja-things',
      number: '06',
      name: 'Poooja Things',
      nameTa: 'பூஜைப் பொருட்கள்',
      description: 'Aromatic cups, natural dhoop, and puja essentials for a peaceful, auspicious home.',
      icon: Flame,
      href: '/shop/pooja-things',
      delay: '2' as const,
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Opening Intro Animation (Session-scoped) */}
      <OpeningIntro />

      {/* =================================================================== */}
      {/* 1. NATURAL ECOMMERCE HERO SECTION (Text-First, Clean & Balanced)    */}
      {/* =================================================================== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-aura-ivory via-aura-cream to-aura-cream/40 py-16 sm:py-20 lg:py-24 border-b border-aura-border">
        {/* Subtle ambient lighting */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-aura-gold/[0.04] rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
          
          <RevealOnScroll>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-aura-border shadow-subtle mb-5 sm:mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-aura-gold flex-shrink-0" />
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.2em] text-aura-goldDark font-semibold whitespace-nowrap">
                Elevate Your Everyday Aura
              </span>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay="1">
            <h1 className="font-serif text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-aura-textPrimary leading-[1.18] sm:leading-[1.15] tracking-tight max-w-3xl mb-4 sm:mb-6">
              Find something special for your style, your home, and every occasion.
            </h1>
          </RevealOnScroll>

          <RevealOnScroll delay="2">
            <p className="text-sm sm:text-base md:text-lg text-aura-textSecondary leading-relaxed max-w-xl mb-6 sm:mb-8 font-normal">
              Browse the shop or message us if you need help choosing.
            </p>
          </RevealOnScroll>

          {/* Action Buttons */}
          <RevealOnScroll delay="3">
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 mb-8 sm:mb-10 w-full sm:w-auto">
              <Link
                href="/shop"
                className="px-6 sm:px-8 py-3 sm:py-3.5 bg-aura-gold hover:bg-aura-goldDark text-white font-medium rounded-full text-xs sm:text-[15px] tracking-wide transition-all shadow-subtle hover:shadow-card flex items-center justify-center gap-2 tactile-button w-full sm:w-auto"
              >
                <span>Shop collections</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/stitching"
                className="px-5 sm:px-7 py-3 sm:py-3.5 bg-white hover:bg-aura-accentBg border border-aura-border hover:border-aura-gold text-aura-textPrimary font-medium rounded-full text-xs sm:text-[15px] tracking-wide transition-all shadow-subtle flex items-center justify-center gap-2 tactile-button w-full sm:w-auto"
              >
                <Scissors className="w-4 h-4 text-aura-goldDark" />
                <span>Ask about stitching</span>
              </Link>

              <a
                href={`https://wa.me/91${whatsAppNumber}?text=${encodeURIComponent('Hi Thirika Aura, I would like to check your collections or ask a question.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 sm:px-7 py-3 sm:py-3.5 bg-emerald-700 hover:bg-emerald-800 text-white font-medium rounded-full text-xs sm:text-[15px] tracking-wide transition-all shadow-subtle flex items-center justify-center gap-2 tactile-button w-full sm:w-auto"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Message us on WhatsApp</span>
              </a>
            </div>
          </RevealOnScroll>

          {/* Category Quick Navigation Links (6 Categories) */}
          <RevealOnScroll delay="3">
            <div className="w-full pt-6 pb-2 border-t border-aura-borderLight flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
              <span className="text-xs uppercase tracking-[0.16em] text-aura-textMuted font-medium mr-1 hidden sm:inline">
                Categories:
              </span>
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={cat.href}
                  className="px-3 py-1.5 rounded-full bg-white/80 hover:bg-white border border-aura-border hover:border-aura-gold text-aura-textPrimary text-xs font-medium transition-colors shadow-subtle flex items-center gap-1.5 tactile-button"
                >
                  <span>{cat.name}</span>
                </Link>
              ))}
            </div>
          </RevealOnScroll>

          {/* Confirmed Reassuring Services (No unconfirmed delivery claims) */}
          <RevealOnScroll delay="4">
            <div className="pt-6 flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-xs text-aura-textSecondary">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-aura-gold flex-shrink-0" />
                <span>Direct WhatsApp ordering</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-aura-gold flex-shrink-0" />
                <span>Blouse stitching by measurement</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-aura-gold flex-shrink-0" />
                <span>Quick replies on WhatsApp</span>
              </div>
            </div>
          </RevealOnScroll>

        </div>
      </section>

      {/* =================================================================== */}
      {/* 2. CATEGORY TILES (6 Categories in Exact Required Order)             */}
      {/* =================================================================== */}
      <section className="py-10 sm:py-16 bg-aura-ivory border-b border-aura-border">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          
          <RevealOnScroll className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-aura-gold font-semibold block mb-1.5">
              Our Collections
            </span>
            <h2 className="font-serif text-xl sm:text-3xl md:text-4xl font-bold text-aura-textPrimary mb-2">
              Browse What We Offer
            </h2>
            <div className="w-12 sm:w-16 h-0.5 bg-aura-gold mx-auto rounded-full" />
          </RevealOnScroll>

          {/* 6 Cards Grid - 2 columns on mobile (3 equal rows), 6 on desktop */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3.5 lg:gap-4">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <RevealOnScroll 
                  key={cat.id} 
                  delay={cat.delay}
                >
                  <Link
                    href={cat.href}
                    className="group bg-white rounded-xl sm:rounded-2xl border border-aura-border hover:border-aura-gold/70 p-3 sm:p-4 flex flex-col justify-between h-full tactile-card shadow-subtle hover:shadow-card transition-all"
                  >
                    <div>
                      {/* Compact Icon Block */}
                      <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-aura-cream border border-aura-borderLight flex items-center justify-center text-aura-goldDark mb-2 sm:mb-2.5 group-hover:scale-105 group-hover:border-aura-gold transition-all duration-300">
                        <Icon className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                      </div>

                      <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-aura-gold font-semibold block mb-0.5">
                        {cat.number}
                      </span>
                      
                      <h3 className="font-serif text-xs sm:text-sm font-bold text-aura-textPrimary group-hover:text-aura-goldDark transition-colors leading-snug line-clamp-2">
                        {cat.name}
                      </h3>
                    </div>

                    {/* Bottom CTA Link */}
                    <div className="mt-2.5 pt-2 border-t border-aura-borderLight/80 flex items-center justify-between text-[10px] sm:text-xs font-semibold text-aura-goldDark">
                      <span>View items</span>
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </Link>
                </RevealOnScroll>
              );
            })}
          </div>

        </div>
      </section>

      {/* =================================================================== */}
      {/* 3. FEATURED PRODUCTS (Only When Real Products Exist)               */}
      {/* =================================================================== */}
      {displayProducts.length > 0 ? (
        <section className="py-16 sm:py-20 bg-aura-cream/40 border-b border-aura-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealOnScroll className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
              <div>
                <span className="text-xs uppercase tracking-[0.25em] text-aura-gold font-semibold block mb-2">
                  Featured
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-aura-textPrimary">
                  Available Now
                </h2>
              </div>

              <Link
                href="/shop"
                className="text-sm font-semibold text-aura-goldDark hover:underline flex items-center gap-1.5 self-start sm:self-auto tactile-button"
              >
                <span>View Full Catalog</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </RevealOnScroll>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {displayProducts.map((product, idx) => {
                const staggerDelay = (String((idx % 4) + 1)) as '1' | '2' | '3' | '4';
                return (
                  <RevealOnScroll key={product.id} delay={staggerDelay}>
                    <ProductCard
                      product={product}
                      whatsAppNumber={whatsAppNumber}
                    />
                  </RevealOnScroll>
                );
              })}
            </div>
          </div>
        </section>
      ) : (
        /* Compact, intentional announcement banner when items are yet to be uploaded */
        <section className="py-10 bg-aura-cream/30 border-b border-aura-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl border border-aura-border p-6 sm:p-7 flex flex-col md:flex-row items-center justify-between gap-5 shadow-subtle">
              <div className="flex items-center gap-3.5 text-left">
                <div className="w-11 h-11 rounded-full bg-aura-accentBg border border-aura-border flex items-center justify-center text-aura-gold flex-shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-bold text-aura-textPrimary">
                    New Products Coming Soon
                  </h3>
                  <p className="text-xs sm:text-sm text-aura-textSecondary mt-0.5">
                    We are currently photographing and listing new collections. Message us on WhatsApp to check available pieces and current pricing.
                  </p>
                </div>
              </div>

              <a
                href={`https://wa.me/91${whatsAppNumber}?text=${encodeURIComponent('Hi Thirika Aura, please share your available designs and current products.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-semibold rounded-full transition-colors flex items-center gap-2 flex-shrink-0 tactile-button"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </div>
        </section>
      )}

      {/* =================================================================== */}
      {/* 4. CLEAR, NATURAL ABOUT SECTION                                    */}
      {/* =================================================================== */}
      <section className="py-16 sm:py-20 bg-white border-b border-aura-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            <div className="lg:col-span-6 space-y-4 text-left">
              <RevealOnScroll>
                <span className="text-xs uppercase tracking-[0.25em] text-aura-gold font-semibold block mb-2">
                  About Us
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-aura-textPrimary leading-tight">
                  Quality Products and Personal Service
                </h2>
              </RevealOnScroll>

              <RevealOnScroll delay="1">
                <p className="text-sm sm:text-base text-aura-textSecondary leading-relaxed">
                  At Thirika Aura, we provide carefully finished jewellery, hair extensions, aari work, blouse tailoring, and poooja things. We coordinate directly with you on WhatsApp so you always know what you are ordering.
                </p>
                <p className="text-sm sm:text-base text-aura-textSecondary leading-relaxed mt-2.5">
                  Whether you are looking for antique jewellery for a wedding, daily-wear micro gold jewellery, or custom blouse stitching to your exact fit, we are glad to help.
                </p>
              </RevealOnScroll>

              <RevealOnScroll delay="2">
                <div className="pt-2">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-aura-goldDark hover:underline"
                  >
                    <span>Learn more about our business</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </RevealOnScroll>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <RevealOnScroll delay="1">
                <div className="p-5 rounded-2xl bg-aura-cream/50 border border-aura-border space-y-2">
                  <Gem className="w-5 h-5 text-aura-gold" />
                  <h3 className="font-serif text-sm font-bold text-aura-textPrimary">Antique & 1 Gram Gold</h3>
                  <p className="text-xs text-aura-textSecondary leading-relaxed">
                    Rich gold-tone finish made for festive days, functions, and daily wear.
                  </p>
                </div>
              </RevealOnScroll>

              <RevealOnScroll delay="2">
                <div className="p-5 rounded-2xl bg-aura-cream/50 border border-aura-border space-y-2">
                  <Flame className="w-5 h-5 text-aura-gold" />
                  <h3 className="font-serif text-sm font-bold text-aura-textPrimary">Poooja Things</h3>
                  <p className="text-xs text-aura-textSecondary leading-relaxed">
                    Traditional aroma dhoop cups and essentials for daily morning puja and evening prayer.
                  </p>
                </div>
              </RevealOnScroll>

              <RevealOnScroll delay="3">
                <div className="p-5 rounded-2xl bg-aura-cream/50 border border-aura-border space-y-2">
                  <Scissors className="w-5 h-5 text-aura-gold" />
                  <h3 className="font-serif text-sm font-bold text-aura-textPrimary">Tailored Blouse Stitching</h3>
                  <p className="text-xs text-aura-textSecondary leading-relaxed">
                    Stitched to your exact measurements, with your preferred neck designs and fit.
                  </p>
                </div>
              </RevealOnScroll>

              <RevealOnScroll delay="4">
                <div className="p-5 rounded-2xl bg-aura-cream/50 border border-aura-border space-y-2">
                  <HeartHandshake className="w-5 h-5 text-aura-gold" />
                  <h3 className="font-serif text-sm font-bold text-aura-textPrimary">Friendly WhatsApp Support</h3>
                  <p className="text-xs text-aura-textSecondary leading-relaxed">
                    Talk directly with us for sizing help, order details, and quick answers.
                  </p>
                </div>
              </RevealOnScroll>
            </div>

          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 5. CUSTOMER REVIEWS (Rendered ONLY When Approved Reviews Exist)    */}
      {/* =================================================================== */}
      {approvedReviews.length > 0 && (
        <section className="py-16 sm:py-20 bg-aura-ivory border-b border-aura-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealOnScroll className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs uppercase tracking-[0.25em] text-aura-gold font-semibold block mb-2">
                Customer Reviews
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-aura-textPrimary mb-3">
                What Our Customers Say
              </h2>
              <div className="w-16 h-0.5 bg-aura-gold mx-auto rounded-full" />
            </RevealOnScroll>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {approvedReviews.map((rev, idx) => {
                const staggerDelay = (String((idx % 3) + 1)) as '1' | '2' | '3';
                return (
                  <RevealOnScroll key={rev.id} delay={staggerDelay}>
                    <div className="p-6 bg-white rounded-2xl border border-aura-border shadow-subtle flex flex-col justify-between h-full tactile-card">
                      <div>
                        <div className="flex items-center gap-1.5 mb-3 text-amber-500">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star
                              key={s}
                              className={`w-4 h-4 ${
                                s <= rev.rating ? 'fill-amber-400 text-amber-400' : 'text-neutral-300'
                              }`}
                            />
                          ))}
                        </div>
                        {rev.comment ? (
                          <p className="text-sm text-aura-textSecondary leading-relaxed italic mb-5">
                            &ldquo;{rev.comment}&rdquo;
                          </p>
                        ) : (
                          <p className="text-sm text-aura-textMuted italic mb-5">
                            Rated {rev.rating} out of 5 stars.
                          </p>
                        )}
                      </div>

                      <div className="pt-3.5 border-t border-aura-borderLight flex items-center justify-between text-xs text-aura-textMuted">
                        <span className="font-semibold text-aura-textPrimary">{rev.authorName}</span>
                        <span>Customer Review</span>
                      </div>
                    </div>
                  </RevealOnScroll>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* =================================================================== */}
      {/* 6. YOUTUBE SECTION BANNER                                          */}
      {/* =================================================================== */}
      <RevealOnScroll>
        <YouTubeBanner youtubeUrl={settings.youtubeUrl} />
      </RevealOnScroll>

      {/* =================================================================== */}
      {/* 7. REASSURING SIMPLE PROMISES FOOTER STRIP                         */}
      {/* =================================================================== */}
      <section className="py-14 bg-aura-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            
            <RevealOnScroll delay="1">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-white border border-aura-border flex items-center justify-center text-aura-goldDark mb-3 shadow-subtle">
                  <Crown className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-base font-bold text-aura-textPrimary mb-1">
                  Jewellery Collections
                </h3>
                <p className="text-xs sm:text-sm text-aura-textSecondary leading-relaxed max-w-xs">
                  Carefully finished antique and 1 gram gold pieces with the warm look of gold.
                </p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay="2">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-white border border-aura-border flex items-center justify-center text-aura-goldDark mb-3 shadow-subtle">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-base font-bold text-aura-textPrimary mb-1">
                  Personal WhatsApp Care
                </h3>
                <p className="text-xs sm:text-sm text-aura-textSecondary leading-relaxed max-w-xs">
                  Message us on WhatsApp anytime to ask questions, check sizing, or place an order.
                </p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay="3">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-white border border-aura-border flex items-center justify-center text-aura-goldDark mb-3 shadow-subtle">
                  <Scissors className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-base font-bold text-aura-textPrimary mb-1">
                  Custom Blouse Stitching
                </h3>
                <p className="text-xs sm:text-sm text-aura-textSecondary leading-relaxed max-w-xs">
                  Tailored to your measurements with your preferred neckline and fitting.
                </p>
              </div>
            </RevealOnScroll>

          </div>
        </div>
      </section>

    </div>
  );
}
