'use client';

import React from 'react';
import { Youtube, ExternalLink, Play } from 'lucide-react';
import { useLanguage } from '@/locales/LanguageContext';

interface YouTubeBannerProps {
  youtubeUrl: string;
}

export default function YouTubeBanner({ youtubeUrl }: YouTubeBannerProps) {
  const { t } = useLanguage();
  const validUrl = youtubeUrl || 'https://youtube.com/@thirikaaura?si=py1T0u6R2CHd42Mo';

  return (
    <section className="bg-gradient-to-r from-[#211C19] via-[#2D2622] to-[#211C19] text-white py-16 sm:py-20 border-y border-aura-gold/30 relative overflow-hidden">
      {/* Background ambient pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="w-[500px] h-[500px] rounded-full border-4 border-aura-gold absolute -top-28 -right-28" />
        <div className="w-[500px] h-[500px] rounded-full border-4 border-aura-gold absolute -bottom-28 -left-28" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-red-950/70 border border-red-500/40 rounded-full text-red-200 text-xs uppercase tracking-wider font-semibold mb-5">
          <Youtube className="w-4 h-4 text-red-500" />
          <span>{t.youtube.badge}</span>
        </div>

        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-4 text-white">
          {t.youtube.title}
        </h2>

        <p className="text-sm sm:text-base text-aura-cream/80 max-w-2xl mx-auto mb-8 font-normal leading-relaxed">
          {t.youtube.subtitle}
        </p>

        <a
          href={validUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 px-8 py-3.5 bg-red-600 hover:bg-red-700 text-white font-medium rounded-full text-sm sm:text-[15px] transition-all shadow-card hover:scale-[1.02] active:scale-[0.98] tactile-button"
        >
          <Play className="w-4 h-4 fill-white" />
          <span>{t.youtube.button}</span>
          <ExternalLink className="w-4 h-4 opacity-75" />
        </a>
      </div>
    </section>
  );
}
