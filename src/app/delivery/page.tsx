import React from 'react';
import { Metadata } from 'next';
import { Truck } from 'lucide-react';
import { getSiteSettings } from '@/lib/db';

export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return {
    title: `Shipping & Delivery | ${settings.businessName}`,
    description: 'Information about shipping and parcel dispatch for Thirika Aura.',
  };
}

export default async function DeliveryPage() {
  const settings = await getSiteSettings();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <div className="w-14 h-14 rounded-full bg-aura-accentBg border border-aura-border mx-auto flex items-center justify-center text-aura-goldDark mb-4 shadow-subtle">
          <Truck className="w-6 h-6" />
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-aura-textPrimary mb-3">
          Shipping & Delivery
        </h1>
        <div className="w-16 h-0.5 bg-aura-gold mx-auto mt-4 rounded-full" />
      </div>

      <div className="bg-white rounded-2xl border border-aura-border p-8 sm:p-12 shadow-subtle space-y-6">
        <p className="text-sm sm:text-base text-aura-textSecondary leading-relaxed whitespace-pre-line">
          {settings.deliveryInfo || 'Delivery details will be finalized directly with our team upon order placement.'}
        </p>
        <div className="p-5 bg-aura-cream/60 rounded-xl border border-aura-borderLight text-xs sm:text-sm text-aura-textSecondary">
          Note: All dispatch schedules and tracking information are provided through WhatsApp for complete transparency.
        </div>
      </div>
    </div>
  );
}
