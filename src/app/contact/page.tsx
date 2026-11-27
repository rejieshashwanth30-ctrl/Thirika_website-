import React from 'react';
import { Metadata } from 'next';
import { PhoneCall, MessageCircle, Youtube, Mail, MapPin } from 'lucide-react';
import { getSiteSettings } from '@/lib/db';

export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return {
    title: `Contact Us | ${settings.businessName}`,
    description: `Connect directly with ${settings.businessName} via WhatsApp or YouTube.`,
  };
}

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const phone = settings.whatsAppNumber || '9363578091';
  const youtubeUrl = settings.youtubeUrl || 'https://youtube.com/@thirikaaura?si=py1T0u6R2CHd42Mo';

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="text-xs uppercase tracking-[0.25em] text-aura-gold font-semibold block mb-2">
          Direct Inquiries
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-aura-textPrimary mb-3">
          Get in Touch
        </h1>
        <p className="text-sm sm:text-base text-aura-textSecondary leading-relaxed">
          We manage all orders and personal consultations directly via WhatsApp to ensure attentive, customized care.
        </p>
        <div className="w-16 h-0.5 bg-aura-gold mx-auto mt-4 rounded-full" />
      </div>

      <div className="space-y-6">
        {/* Primary WhatsApp Card */}
        <div className="p-8 sm:p-10 bg-white rounded-2xl border border-aura-border shadow-subtle flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-start gap-5">
            <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 flex-shrink-0">
              <MessageCircle className="w-7 h-7" />
            </div>
            <div>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-aura-textPrimary mb-1">
                WhatsApp Orders & Consultation
              </h2>
              <p className="text-sm text-aura-textSecondary leading-relaxed mb-2">
                Available for product catalog requests, blouse stitching consultations, and custom order assistance.
              </p>
              <span className="text-sm font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                +91 {phone}
              </span>
            </div>
          </div>

          <a
            href={`https://wa.me/91${phone}?text=${encodeURIComponent('Hi Thirika Aura, I would like to get in touch regarding your collections.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3.5 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold rounded-full transition-colors flex-shrink-0 shadow-subtle tactile-button"
          >
            Open WhatsApp
          </a>
        </div>

        {/* YouTube Official Media Card */}
        <div className="p-8 sm:p-10 bg-white rounded-2xl border border-aura-border shadow-subtle flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-start gap-5">
            <div className="w-14 h-14 rounded-full bg-red-50 border border-red-200 flex items-center justify-center text-red-600 flex-shrink-0">
              <Youtube className="w-7 h-7" />
            </div>
            <div>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-aura-textPrimary mb-1">
                Official YouTube Channel
              </h2>
              <p className="text-sm text-aura-textSecondary leading-relaxed">
                Watch our latest product videos, jewellery showcases, and styling inspiration.
              </p>
            </div>
          </div>

          <a
            href={youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3.5 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold rounded-full transition-colors flex-shrink-0 shadow-subtle tactile-button"
          >
            Visit Channel
          </a>
        </div>

        {/* Email / Address if configured by owner */}
        {(settings.contactEmail || settings.contactAddress) && (
          <div className="p-6 sm:p-8 bg-aura-cream/60 rounded-2xl border border-aura-border text-sm text-aura-textSecondary space-y-3">
            {settings.contactEmail && (
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-aura-goldDark" />
                <span>{settings.contactEmail}</span>
              </p>
            )}
            {settings.contactAddress && (
              <p className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-aura-goldDark" />
                <span>{settings.contactAddress}</span>
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
