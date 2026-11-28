'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { 
  ShoppingBag, 
  Menu, 
  X, 
  Search, 
  Globe, 
  PhoneCall, 
  Youtube,
  MessageCircle
} from 'lucide-react';
import { useLanguage } from '@/locales/LanguageContext';
import { useCart } from '@/lib/CartContext';
import { SiteSettings } from '@/types';

interface HeaderProps {
  settings: SiteSettings;
}

export default function Header({ settings }: HeaderProps) {
  const { lang, setLang, t } = useLanguage();
  const { itemCount, setIsOpen } = useCart();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard accessibility: Escape closes search and mobile menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Outside click to close search bar
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (searchOpen && searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [searchOpen]);

  // Focus input when search opens
  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 50);
    }
  }, [searchOpen]);

  // If on admin routes, do not render storefront header
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const whatsAppNumber = settings.whatsAppNumber || '9363578091';
  const youtubeUrl = settings.youtubeUrl || 'https://youtube.com/@thirikaaura?si=py1T0u6R2CHd42Mo';

  const navLinks = [
    { href: '/', label: t.nav.home },
    { href: '/shop', label: t.nav.shop },
    { href: '/stitching', label: t.nav.blouseStitching },
    { href: '/about', label: t.nav.about },
    { href: '/reviews', label: t.nav.reviews },
    { href: '/contact', label: t.nav.contact },
  ];

  const categoryQuickLinks = [
    { href: '/shop/antique-jewellery', label: 'Antique Jewellery' },
    { href: '/shop/one-gram-gold', label: '1 Gram Gold Jewellery' },
    { href: '/shop/hair-extensions', label: 'Hair Extensions' },
    { href: '/shop/aari-work', label: 'Aari Work' },
    { href: '/stitching', label: 'Blouse Stitching' },
    { href: '/shop/pooja-things', label: 'Poooja Things' },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/shop?q=${encodeURIComponent(searchQuery.trim())}`;
      setSearchOpen(false);
    }
  };

  return (
    <header className={`sticky top-0 z-40 border-b transition-all duration-300 ease-out ${
      scrolled 
        ? 'header-scrolled bg-white/95 backdrop-blur-md shadow-subtle border-aura-border' 
        : 'bg-aura-ivory/95 backdrop-blur-md border-aura-border'
    }`}>
      {/* Top Announcement Bar */}
      <div className="bg-[#241F1C] text-aura-cream py-1.5 px-3 sm:px-4 border-b border-aura-gold/20 text-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Mobile Single-Line Announcement (Clean & Non-wrapping) */}
          <a
            href={`https://wa.me/91${whatsAppNumber}?text=${encodeURIComponent('Hi Thirika Aura, I have a question about your collections.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="md:hidden w-full flex items-center justify-center gap-1.5 text-[11px] font-medium text-aura-cream hover:text-aura-goldLight transition-colors py-0.5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
            <span className="truncate">Questions? Chat with us on WhatsApp</span>
            <span className="text-aura-goldLight font-bold">→</span>
          </a>

          {/* Desktop Full Announcement Strip */}
          <div className="hidden md:flex items-center justify-between w-full">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-aura-goldLight animate-pulse" />
              <span className="font-normal text-aura-goldMuted tracking-normal">
                {lang === 'ta' 
                  ? 'அனைத்து ஆர்டர்களும் வாட்ஸ்அப் வழியாக உறுதி செய்யப்படுகின்றன' 
                  : 'Order on WhatsApp or message us with any questions'}
              </span>
            </div>

            <div className="flex items-center gap-5 text-aura-cream/80 text-xs">
              {/* Phone Number */}
              <a
                href={`https://wa.me/91${whatsAppNumber}?text=${encodeURIComponent('Hi Thirika Aura, I am reaching out from your website.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-aura-goldLight transition-colors flex items-center gap-1.5"
              >
                <PhoneCall className="w-3.5 h-3.5 text-aura-goldLight" />
                <span className="font-medium">+91 {whatsAppNumber}</span>
              </a>

              {/* YouTube Channel */}
              <a
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-red-400 transition-colors hidden md:flex items-center gap-1.5"
                title="Official YouTube Channel"
              >
                <Youtube className="w-3.5 h-3.5 text-red-500" />
                <span>YouTube</span>
              </a>

              {/* Language Switcher */}
              <div className="flex items-center gap-1.5 border-l border-white/20 pl-4">
                <Globe className="w-3.5 h-3.5 text-aura-goldLight" />
                <button
                  type="button"
                  onClick={() => setLang(lang === 'en' ? 'ta' : 'en')}
                  className="font-medium hover:text-aura-goldLight transition-colors cursor-pointer text-xs"
                  aria-label="Switch language"
                >
                  {lang === 'en' ? 'தமிழ்' : 'English'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16 md:h-18">
          {/* Brand Logo & Wordmark - Compact, single row & strictly non-wrapping */}
          <Link 
            href="/" 
            className="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-shrink group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aura-gold rounded py-1"
          >
            <div className="relative w-8 h-8 sm:w-10 sm:h-10 md:w-11 md:h-11 flex-shrink-0 overflow-hidden rounded-full border border-aura-gold/40 p-0.5 bg-white shadow-subtle group-hover:border-aura-gold transition-colors">
              <Image
                src="/images/thirika-aura-logo.jpg"
                alt="Thirika Aura Brand Logo"
                width={44}
                height={44}
                priority
                className="w-full h-full object-contain rounded-full"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-serif text-[15px] sm:text-lg md:text-xl lg:text-2xl tracking-[0.08em] sm:tracking-[0.12em] text-aura-textPrimary font-semibold leading-none whitespace-nowrap group-hover:text-aura-goldDark transition-colors">
                THIRIKA AURA
              </span>
              <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-aura-gold font-medium mt-1 leading-none whitespace-nowrap">
                EST. 2026
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[15px] font-medium transition-colors py-1 relative ${
                    isActive
                      ? 'text-aura-goldDark font-semibold'
                      : 'text-aura-textPrimary/80 hover:text-aura-textPrimary'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-aura-gold rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Controls: Search, Cart, WhatsApp (Desktop), Mobile Toggle */}
          <div className="flex items-center gap-1 sm:gap-2 md:gap-3 flex-shrink-0">
            {/* Quick WhatsApp Action (Desktop) */}
            <a
              href={`https://wa.me/91${whatsAppNumber}?text=${encodeURIComponent('Hi Thirika Aura, I would like to check your collections or ask a question.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-full text-xs font-medium transition-colors shadow-subtle tactile-button"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>

            {/* Search Trigger */}
            <button
              type="button"
              onClick={() => setSearchOpen(!searchOpen)}
              className={`p-2 sm:p-2.5 rounded-full transition-colors tactile-button ${
                searchOpen 
                  ? 'bg-aura-gold text-white' 
                  : 'text-aura-textSecondary hover:text-aura-textPrimary hover:bg-aura-accentBg'
              }`}
              aria-label={searchOpen ? 'Close search' : 'Open search'}
              aria-expanded={searchOpen}
            >
              {searchOpen ? <X className="w-4 h-4 sm:w-5 sm:h-5" /> : <Search className="w-4 h-4 sm:w-5 sm:h-5" />}
            </button>

            {/* Cart Button with Count Badge */}
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="relative p-2 sm:p-2.5 rounded-full text-aura-textPrimary hover:bg-aura-accentBg border border-aura-borderLight transition-all hover:border-aura-gold flex items-center justify-center shadow-subtle tactile-button"
              aria-label={`Shopping Cart with ${itemCount} items`}
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5 text-aura-goldDark" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-aura-gold text-white text-[10px] font-bold w-4 h-4 sm:w-4.5 sm:h-4.5 rounded-full flex items-center justify-center shadow">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Trigger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-aura-textSecondary hover:text-aura-textPrimary rounded-lg tactile-button"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
            </button>
          </div>
        </div>

        {/* Clean, Non-overlapping Search Bar Drawer */}
        {searchOpen && (
          <div ref={searchRef} className="py-3 border-t border-aura-borderLight animate-fadeIn">
            <form onSubmit={handleSearchSubmit} className="relative max-w-2xl mx-auto flex items-center gap-2">
              <div className="relative flex-1">
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search jewellery, hair extensions, aari work, poooja things..."
                  className="w-full pl-10 pr-9 py-2.5 rounded-full border border-aura-gold/50 bg-white text-aura-textPrimary placeholder:text-aura-textMuted text-sm focus:outline-none focus:border-aura-gold focus:ring-1 focus:ring-aura-gold shadow-sm"
                />
                <Search className="w-4 h-4 text-aura-textMuted absolute left-3.5 top-3.5" />
                
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-3 text-aura-textMuted hover:text-aura-textPrimary"
                    aria-label="Clear search input"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <button
                type="submit"
                className="px-5 py-2.5 bg-aura-gold text-white text-xs font-semibold rounded-full hover:bg-aura-goldDark transition-colors shadow-subtle tactile-button whitespace-nowrap"
              >
                Search
              </button>

              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-2 text-aura-textSecondary hover:text-aura-textPrimary rounded-full transition-colors"
                aria-label="Close search bar"
                title="Close (Esc)"
              >
                <X className="w-5 h-5" />
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-aura-ivory border-b border-aura-border px-5 py-6 shadow-dropdown animate-fadeIn max-h-[85vh] overflow-y-auto">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-base font-medium py-2.5 border-b border-aura-borderLight flex items-center justify-between ${
                  pathname === link.href ? 'text-aura-goldDark font-semibold' : 'text-aura-textPrimary'
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Quick Category Navigation on Mobile */}
            <div className="pt-2">
              <span className="text-xs font-semibold text-aura-gold uppercase tracking-wider block mb-2">
                Categories
              </span>
              <div className="grid grid-cols-1 gap-1.5 pl-2">
                {categoryQuickLinks.map((cat) => (
                  <Link
                    key={cat.href}
                    href={cat.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-sm text-aura-textSecondary hover:text-aura-textPrimary py-1.5"
                  >
                    • {cat.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-4 flex flex-col gap-2.5">
              <a
                href={`https://wa.me/91${whatsAppNumber}?text=${encodeURIComponent('Hi Thirika Aura, I would like to check prices or ask a question.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-5 py-3 bg-emerald-700 hover:bg-emerald-800 text-white rounded-full text-sm font-medium transition-colors shadow-subtle"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Message on WhatsApp</span>
              </a>

              <a
                href={`tel:+91${whatsAppNumber}`}
                className="flex items-center justify-center gap-2 text-sm font-medium text-aura-textSecondary hover:text-aura-textPrimary py-2.5 border border-aura-border rounded-full bg-white"
              >
                <PhoneCall className="w-4 h-4 text-aura-goldDark" />
                <span>Call +91 {whatsAppNumber}</span>
              </a>

              <a
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 text-sm font-medium text-red-600 hover:text-red-700 py-2 border border-red-200 rounded-full bg-red-50/50"
              >
                <Youtube className="w-4 h-4 text-red-600" />
                <span>YouTube Channel</span>
              </a>

              <div className="flex items-center justify-between pt-3 border-t border-aura-borderLight">
                <span className="text-xs text-aura-textSecondary">Language / மொழி</span>
                <button
                  type="button"
                  onClick={() => setLang(lang === 'en' ? 'ta' : 'en')}
                  className="px-3.5 py-1.5 bg-aura-cream border border-aura-border rounded-full text-xs font-semibold text-aura-goldDark"
                >
                  {lang === 'en' ? 'தமிழ்' : 'English'}
                </button>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
