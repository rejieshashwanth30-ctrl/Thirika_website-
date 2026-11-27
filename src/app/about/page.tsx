import React from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Crown, HeartHandshake, ArrowRight, MessageCircle, Gem } from 'lucide-react';
import { getSiteSettings } from '@/lib/db';

export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return {
    title: `About Us | ${settings.businessName}`,
    description: settings.aboutStory || 'About Thirika Aura - jewellery, sambirani, hair extensions, and blouse stitching.',
  };
}

export default async function AboutPage() {
  const settings = await getSiteSettings();
  const whatsAppNumber = settings.whatsAppNumber || '9363578091';

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* Brand Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="relative w-32 h-32 sm:w-36 sm:h-36 mx-auto mb-6 rounded-full p-1 bg-white border border-aura-gold/40 shadow-subtle flex items-center justify-center">
          <Image
            src="/images/thirika-aura-logo.jpg"
            alt="Thirika Aura Logo"
            width={140}
            height={140}
            className="w-full h-full object-contain rounded-full"
          />
        </div>
        <span className="text-xs uppercase tracking-[0.25em] text-aura-gold font-semibold block mb-2">
          EST. 2026 • Thirika Aura
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-aura-textPrimary mb-3">
          About Thirika Aura
        </h1>
        <p className="text-base sm:text-lg text-aura-textSecondary leading-relaxed">
          Jewellery, sambirani, hair extensions and blouse stitching
        </p>
        <div className="w-16 h-0.5 bg-aura-gold mx-auto mt-4 rounded-full" />
      </div>

      <div className="space-y-10">
        {/* Story & Standards Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl border border-aura-border p-7 sm:p-9 shadow-subtle flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-aura-cream border border-aura-border flex items-center justify-center text-aura-goldDark">
                  <Gem className="w-5 h-5" />
                </div>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-aura-textPrimary">
                  Our Story
                </h2>
              </div>
              <p className="text-sm sm:text-base text-aura-textSecondary leading-relaxed whitespace-pre-line">
                {settings.aboutStory}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-aura-border p-7 sm:p-9 shadow-subtle flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-aura-cream border border-aura-border flex items-center justify-center text-aura-goldDark">
                  <Crown className="w-5 h-5" />
                </div>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-aura-textPrimary">
                  How We Work
                </h2>
              </div>
              <p className="text-sm sm:text-base text-aura-textSecondary leading-relaxed whitespace-pre-line">
                {settings.aboutValues}
              </p>
            </div>
          </div>
        </div>

        {/* Service Area */}
        {settings.serviceArea && (
          <div className="bg-aura-cream/60 rounded-2xl border border-aura-border p-6 sm:p-8 text-center">
            <span className="font-serif text-base font-bold text-aura-textPrimary block mb-1">
              Service Area & Delivery
            </span>
            <p className="text-sm text-aura-textSecondary max-w-xl mx-auto">{settings.serviceArea}</p>
          </div>
        )}

        {/* WhatsApp Consultation Action */}
        <div className="text-center pt-4">
          <a
            href={`https://wa.me/91${whatsAppNumber}?text=${encodeURIComponent('Hi Thirika Aura, I would like to learn more about your brand and products.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-emerald-700 hover:bg-emerald-800 text-white text-sm sm:text-base font-medium rounded-full transition-colors shadow-subtle tactile-button"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Message us on WhatsApp</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
