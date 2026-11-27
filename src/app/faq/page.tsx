import React from 'react';
import { Metadata } from 'next';
import { HelpCircle, ChevronDown } from 'lucide-react';
import { getSiteSettings } from '@/lib/db';

export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return {
    title: `Frequently Asked Questions | ${settings.businessName}`,
    description: 'Find answers to common questions about ordering, payments, and delivery.',
  };
}

export default async function FAQPage() {
  const settings = await getSiteSettings();
  const faqs = settings.faqs || [];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="text-xs uppercase tracking-[0.25em] text-aura-gold font-semibold block mb-2">
          Help & Guidance
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-aura-textPrimary mb-3">
          Frequently Asked Questions
        </h1>
        <div className="w-16 h-0.5 bg-aura-gold mx-auto mt-4 rounded-full" />
      </div>

      <div className="space-y-5">
        {faqs.map((faq, idx) => (
          <div key={idx} className="p-6 sm:p-8 bg-white rounded-2xl border border-aura-border shadow-subtle">
            <h2 className="font-serif text-base sm:text-lg font-bold text-aura-textPrimary mb-2.5">
              {faq.question}
            </h2>
            <p className="text-sm sm:text-base text-aura-textSecondary leading-relaxed whitespace-pre-line">
              {faq.answer}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
