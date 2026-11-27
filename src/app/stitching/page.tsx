'use client';

import React, { useState } from 'react';
import { 
  Scissors, 
  Sparkles, 
  MessageCircle, 
  CheckCircle2, 
  Info,
} from 'lucide-react';
import { useLanguage } from '@/locales/LanguageContext';
import { generateStitchingWhatsAppLink } from '@/lib/utils';
import RevealOnScroll from '@/components/RevealOnScroll';

export default function BlouseStitchingPage() {
  const { t } = useLanguage();

  const [customerName, setCustomerName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [blouseType, setBlouseType] = useState('');
  const [measurementsOrNotes, setMeasurementsOrNotes] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const whatsAppNumber = '9363578091';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!customerName.trim() || !contactNumber.trim() || !blouseType.trim()) {
      setErrorMsg('Please enter your name, contact number, and blouse style.');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');

    try {
      // 1. Record enquiry in background database
      await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          contactNumber,
          blouseType,
          measurementsOrNotes,
          preferredDate,
          honeypot,
        }),
      });
    } catch (e) {
      console.warn('Enquiry background log notice', e);
    }

    // 2. Build pre-filled WhatsApp link
    const waLink = generateStitchingWhatsAppLink({
      phone: whatsAppNumber,
      customerName,
      contactNumber,
      blouseType,
      measurementsOrNotes,
      preferredDate,
    });

    setSubmitted(true);
    setSubmitting(false);

    // 3. Open WhatsApp directly
    if (typeof window !== 'undefined') {
      window.open(waLink, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      {/* Header */}
      <RevealOnScroll className="text-center max-w-3xl mx-auto mb-12">
        <div className="w-12 h-12 rounded-full bg-aura-accentBg border border-aura-border mx-auto flex items-center justify-center text-aura-goldDark mb-3 shadow-subtle">
          <Scissors className="w-6 h-6" />
        </div>
        <span className="text-xs uppercase tracking-[0.25em] text-aura-gold font-semibold block mb-2">
          Tailoring Service
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-aura-textPrimary mb-3">
          {t.stitching.title}
        </h1>
        <p className="text-sm sm:text-base text-aura-textSecondary leading-relaxed">
          {t.stitching.subtitle}
        </p>
        <div className="w-16 h-0.5 bg-aura-gold mx-auto mt-4 rounded-full" />
      </RevealOnScroll>

      {/* Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Column: Process Guidance (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-aura-border p-6 sm:p-7 shadow-subtle space-y-5">
            <h2 className="font-serif text-lg font-bold text-aura-textPrimary border-b border-aura-borderLight pb-3">
              {t.stitching.howItWorksTitle}
            </h2>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-aura-cream border border-aura-border flex items-center justify-center text-xs font-bold text-aura-goldDark flex-shrink-0 mt-0.5">
                  1
                </div>
                <div>
                  <h3 className="font-serif text-sm sm:text-base font-bold text-aura-textPrimary">
                    {t.stitching.step1Title}
                  </h3>
                  <p className="text-xs sm:text-sm text-aura-textSecondary leading-relaxed mt-0.5">
                    {t.stitching.step1Desc}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-aura-cream border border-aura-border flex items-center justify-center text-xs font-bold text-aura-goldDark flex-shrink-0 mt-0.5">
                  2
                </div>
                <div>
                  <h3 className="font-serif text-sm sm:text-base font-bold text-aura-textPrimary">
                    {t.stitching.step2Title}
                  </h3>
                  <p className="text-xs sm:text-sm text-aura-textSecondary leading-relaxed mt-0.5">
                    {t.stitching.step2Desc}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-aura-cream border border-aura-border flex items-center justify-center text-xs font-bold text-aura-goldDark flex-shrink-0 mt-0.5">
                  3
                </div>
                <div>
                  <h3 className="font-serif text-sm sm:text-base font-bold text-aura-textPrimary">
                    {t.stitching.step3Title}
                  </h3>
                  <p className="text-xs sm:text-sm text-aura-textSecondary leading-relaxed mt-0.5">
                    {t.stitching.step3Desc}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Popular Necklines card */}
          <div className="bg-aura-cream/50 rounded-2xl border border-aura-border p-6 space-y-2.5">
            <h3 className="font-serif text-sm font-bold text-aura-textPrimary flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-aura-gold" />
              <span>Available Styles</span>
            </h3>
            <p className="text-xs text-aura-textSecondary leading-relaxed">
              We stitch princess cut, aari embroidery, boat neck, bridal blouses, and custom linings based on your requirements.
            </p>
            <div className="pt-1.5 flex flex-wrap gap-2 text-xs font-medium text-aura-textSecondary">
              <span className="px-3 py-1 bg-white border border-aura-borderLight rounded-full">Princess Cut</span>
              <span className="px-3 py-1 bg-white border border-aura-borderLight rounded-full">Aari Work</span>
              <span className="px-3 py-1 bg-white border border-aura-borderLight rounded-full">Boat Neck</span>
              <span className="px-3 py-1 bg-white border border-aura-borderLight rounded-full">Bridal Lining</span>
            </div>
          </div>
        </div>

        {/* Right Column: Enquiry Form (7 cols) */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-2xl border border-aura-border p-6 sm:p-8 shadow-subtle">
            <div className="mb-6">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-aura-textPrimary mb-1">
                {t.stitching.formTitle}
              </h2>
              <p className="text-xs sm:text-sm text-aura-textSecondary">
                {t.stitching.formSubtitle}
              </p>
            </div>

            {submitted ? (
              <div className="p-8 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="font-serif text-xl font-bold text-emerald-950">
                  Enquiry Prepared!
                </h3>
                <p className="text-sm text-emerald-800 leading-relaxed max-w-md mx-auto">
                  Your enquiry has been prepared and WhatsApp was opened. If WhatsApp did not open automatically, click the button below:
                </p>
                <div className="pt-2">
                  <a
                    href={generateStitchingWhatsAppLink({
                      phone: whatsAppNumber,
                      customerName,
                      contactNumber,
                      blouseType,
                      measurementsOrNotes,
                      preferredDate,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-7 py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm rounded-full shadow-subtle transition-colors tactile-button"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Open WhatsApp</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Customer Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-aura-textSecondary uppercase tracking-wider mb-1.5">
                      {t.stitching.nameLabel} *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={t.stitching.namePlaceholder}
                      className="w-full px-4 py-2.5 rounded-xl border border-aura-border bg-aura-cream/40 text-sm text-aura-textPrimary focus:outline-none focus:border-aura-gold focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-aura-textSecondary uppercase tracking-wider mb-1.5">
                      {t.stitching.phoneLabel} *
                    </label>
                    <input
                      type="tel"
                      required
                      value={contactNumber}
                      onChange={(e) => setContactNumber(e.target.value)}
                      placeholder={t.stitching.phonePlaceholder}
                      className="w-full px-4 py-2.5 rounded-xl border border-aura-border bg-aura-cream/40 text-sm text-aura-textPrimary focus:outline-none focus:border-aura-gold focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                {/* Blouse Type */}
                <div>
                  <label className="block text-xs font-semibold text-aura-textSecondary uppercase tracking-wider mb-1.5">
                    {t.stitching.blouseTypeLabel} *
                  </label>
                  <input
                    type="text"
                    required
                    value={blouseType}
                    onChange={(e) => setBlouseType(e.target.value)}
                    placeholder={t.stitching.blouseTypePlaceholder}
                    className="w-full px-4 py-2.5 rounded-xl border border-aura-border bg-aura-cream/40 text-sm text-aura-textPrimary focus:outline-none focus:border-aura-gold focus:bg-white transition-colors"
                  />
                </div>

                {/* Measurements / Notes */}
                <div>
                  <label className="block text-xs font-semibold text-aura-textSecondary uppercase tracking-wider mb-1.5">
                    {t.stitching.measurementsLabel}
                  </label>
                  <textarea
                    rows={3}
                    value={measurementsOrNotes}
                    onChange={(e) => setMeasurementsOrNotes(e.target.value)}
                    placeholder={t.stitching.measurementsPlaceholder}
                    className="w-full px-4 py-2.5 rounded-xl border border-aura-border bg-aura-cream/40 text-sm text-aura-textPrimary focus:outline-none focus:border-aura-gold focus:bg-white transition-colors"
                  />
                </div>

                {/* Preferred Date */}
                <div>
                  <label className="block text-xs font-semibold text-aura-textSecondary uppercase tracking-wider mb-1.5">
                    {t.stitching.dateLabel}
                  </label>
                  <input
                    type="text"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    placeholder="e.g. Needed before function on Dec 15th"
                    className="w-full px-4 py-2.5 rounded-xl border border-aura-border bg-aura-cream/40 text-sm text-aura-textPrimary focus:outline-none focus:border-aura-gold focus:bg-white transition-colors"
                  />
                </div>

                {/* WhatsApp Attachment Reminder */}
                <div className="p-3.5 bg-amber-50/70 border border-amber-200/60 rounded-xl text-xs text-amber-900/80 leading-relaxed flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-amber-700 flex-shrink-0 mt-0.5" />
                  <span>{t.stitching.attachmentNote}</span>
                </div>

                {/* Honeypot field */}
                <div className="hidden" aria-hidden="true">
                  <input
                    type="text"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                  />
                </div>

                {errorMsg && (
                  <p className="text-sm text-red-600 font-medium">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 px-6 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm rounded-full transition-all shadow-subtle hover:shadow-card flex items-center justify-center gap-2 tactile-button"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.stitching.submitButton}</span>
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
