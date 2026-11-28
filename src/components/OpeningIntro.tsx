'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';

const STORAGE_KEY = 'thirika_aura_intro_shown';

export default function OpeningIntro() {
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    // 1. Check prefers-reduced-motion
    if (typeof window !== 'undefined') {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) {
        // Skip opening animation immediately for reduced motion users
        return;
      }

      // 2. Check if already shown in this browser session
      const alreadyShown = sessionStorage.getItem(STORAGE_KEY);
      if (alreadyShown) {
        return;
      }

      // Show intro on first visit of session
      setVisible(true);

      // Begin graceful exit transition around 1.35s, complete and unmount around 1.8s
      const exitTimer = setTimeout(() => {
        setExiting(true);
      }, 1400);

      const finishTimer = setTimeout(() => {
        setVisible(false);
        try {
          sessionStorage.setItem(STORAGE_KEY, 'true');
        } catch (e) {
          // Ignore private browsing storage restrictions
        }
      }, 1850);

      // Allow Escape key to exit instantly
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          setExiting(true);
          setVisible(false);
          try {
            sessionStorage.setItem(STORAGE_KEY, 'true');
          } catch {}
        }
      };
      window.addEventListener('keydown', handleKeyDown);

      return () => {
        clearTimeout(exitTimer);
        clearTimeout(finishTimer);
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, []);

  const handleSkip = () => {
    setExiting(true);
    setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem(STORAGE_KEY, 'true');
      } catch {}
    }, 150);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Welcome to Thirika Aura"
      aria-modal="true"
      className={`intro-overlay fixed inset-0 z-50 flex items-center justify-center bg-aura-cream transition-all duration-500 ease-out ${
        exiting ? 'animate-intro-exit' : ''
      }`}
    >
      {/* Background warm ivory ambience */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#FDFBF7] via-[#FAF7F2] to-[#F5EFE6] pointer-events-none" />

      {/* Subtle fine concentric frame */}
      <div className="absolute inset-4 sm:inset-8 border border-aura-gold/20 rounded-2xl pointer-events-none" />

      {/* Center Brand Artwork & Wordmark */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-sm">
        {/* Logo Container with gentle scale and opacity settle */}
        <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full p-1 bg-white border border-aura-gold/40 shadow-card flex items-center justify-center animate-intro-logo overflow-hidden">
          <Image
            src="/images/thirika-aura-logo.jpg"
            alt="Thirika Aura Logo"
            width={180}
            height={180}
            priority
            className="w-full h-full object-contain rounded-full"
          />
        </div>

        {/* Wordmark and welcome message */}
        <div className="mt-6 space-y-1.5 opacity-0 animate-intro-wordmark">
          <h1 className="font-serif text-2xl sm:text-3xl tracking-[0.2em] font-semibold text-aura-textPrimary">
            THIRIKA AURA
          </h1>
          <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.25em] text-aura-gold font-medium">
            <span>EST. 2026</span>
            <span className="w-1 h-1 rounded-full bg-aura-gold/60" />
            <span>Elevate Your Everyday Aura</span>
          </div>
        </div>
      </div>

      {/* Subtle skip control in corner */}
      <button
        type="button"
        onClick={handleSkip}
        className="absolute bottom-6 sm:bottom-10 text-[11px] uppercase tracking-widest text-aura-textMuted hover:text-aura-textPrimary transition-colors px-3 py-1 rounded border border-aura-borderLight hover:border-aura-gold bg-white/60 backdrop-blur-sm"
      >
        Skip intro
      </button>
    </div>
  );
}
