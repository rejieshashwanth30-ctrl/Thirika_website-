'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { 
  Search, 
  SlidersHorizontal, 
  X, 
  ArrowUpDown,
  Sparkles,
  MessageCircle
} from 'lucide-react';
import { Product, ProductCategory, SiteSettings } from '@/types';
import ProductCard from '@/components/ProductCard';
import RevealOnScroll from '@/components/RevealOnScroll';
import { useLanguage } from '@/locales/LanguageContext';

interface ShopClientProps {
  initialProducts: Product[];
  settings: SiteSettings;
  initialCategory?: ProductCategory | 'all';
  initialSearch?: string;
}

export default function ShopClient({
  initialProducts,
  settings,
  initialCategory,
  initialSearch = '',
}: ShopClientProps) {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'all');
  const [searchQuery, setSearchQuery] = useState(initialSearch.trim());
  const [sortBy, setSortBy] = useState<'newest' | 'price-asc' | 'price-desc'>('newest');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // 5 Categories in exact required order
  const categories = [
    { id: 'all', label: 'All Collections' },
    { id: 'antique-jewellery', label: 'Antique Jewellery' },
    { id: 'one-gram-gold', label: '1 Gram Gold Jewellery' },
    { id: 'hair-extensions', label: 'Hair Extensions' },
    { id: 'sambirani', label: 'Sambirani' },
    { id: 'blouse-stitching', label: 'Blouse Stitching' },
  ];

  const filteredProducts = useMemo(() => {
    return initialProducts.filter((product) => {
      // Category filter with alias handling (one-gram-gold matches 'one-gram-gold' or legacy 'jewellery')
      if (selectedCategory !== 'all') {
        if (selectedCategory === 'one-gram-gold') {
          if (product.category !== 'one-gram-gold' && product.category !== 'jewellery') {
            return false;
          }
        } else if (product.category !== selectedCategory) {
          return false;
        }
      }

      // In stock filter
      if (inStockOnly && !product.inStock) {
        return false;
      }

      // Search query filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesDesc = (product.description || '').toLowerCase().includes(query);
        const matchesCat = product.category.toLowerCase().includes(query);
        if (!matchesName && !matchesDesc && !matchesCat) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [initialProducts, selectedCategory, searchQuery, sortBy, inStockOnly]);

  const whatsAppNumber = settings.whatsAppNumber || '9363578091';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-xs uppercase tracking-[0.25em] text-aura-gold font-semibold block mb-2">
          {t.shop.subtitle}
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-aura-textPrimary mb-3">
          {t.shop.title}
        </h1>
        <div className="w-16 h-0.5 bg-aura-gold mx-auto mt-3 rounded-full" />
      </div>

      {/* Control Bar: Categories, Search, Filters */}
      <div className="bg-white rounded-2xl border border-aura-border p-4 sm:p-5 shadow-subtle mb-10">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          
          {/* Category Tabs (Desktop) */}
          <div className="hidden lg:flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all tactile-button ${
                  selectedCategory === cat.id
                    ? 'bg-aura-gold text-white shadow-subtle font-semibold'
                    : 'text-aura-textSecondary hover:text-aura-textPrimary hover:bg-aura-accentBg'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Input & Controls */}
          <div className="flex items-center gap-3 flex-1 lg:max-w-md lg:justify-end">
            <div className="relative flex-1">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search jewellery, sambirani, hair extensions..."
                className="w-full pl-9 pr-8 py-2 rounded-full border border-aura-border bg-aura-cream/50 text-sm text-aura-textPrimary placeholder:text-aura-textMuted focus:outline-none focus:border-aura-gold"
              />
              <Search className="w-4 h-4 text-aura-textMuted absolute left-3 top-3" />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-2.5 text-aura-textMuted hover:text-aura-textPrimary"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="appearance-none bg-aura-cream/50 border border-aura-border rounded-full pl-3.5 pr-8 py-2 text-xs sm:text-sm font-medium text-aura-textPrimary focus:outline-none focus:border-aura-gold cursor-pointer"
              >
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
              <ArrowUpDown className="w-3.5 h-3.5 text-aura-textMuted absolute right-2.5 top-3 pointer-events-none" />
            </div>

            {/* Mobile Filter Button */}
            <button
              type="button"
              onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
              className="lg:hidden p-2.5 rounded-full border border-aura-border bg-aura-cream/50 text-aura-textPrimary"
              aria-label="Filter"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mobile Category & Stock filters */}
        {mobileFilterOpen && (
          <div className="lg:hidden pt-4 mt-4 border-t border-aura-borderLight space-y-4 animate-fadeIn">
            <div>
              <span className="text-xs font-semibold text-aura-textSecondary block mb-2">
                Filter by Category
              </span>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setMobileFilterOpen(false);
                    }}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium ${
                      selectedCategory === cat.id
                        ? 'bg-aura-gold text-white font-semibold'
                        : 'bg-aura-cream border border-aura-border text-aura-textSecondary'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="mobile-in-stock"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="w-4 h-4 rounded text-aura-gold focus:ring-aura-gold border-aura-border"
              />
              <label htmlFor="mobile-in-stock" className="text-xs text-aura-textPrimary cursor-pointer">
                In Stock Only
              </label>
            </div>
          </div>
        )}

        {/* Desktop in-stock toggle & counts bar */}
        <div className="hidden lg:flex items-center justify-between pt-3 mt-3 border-t border-aura-borderLight text-xs sm:text-sm text-aura-textMuted">
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="desktop-in-stock"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="w-4 h-4 rounded text-aura-gold focus:ring-aura-gold border-aura-border cursor-pointer"
            />
            <label htmlFor="desktop-in-stock" className="text-xs sm:text-sm text-aura-textSecondary cursor-pointer">
              In Stock Only
            </label>
          </div>

          <div className="flex items-center gap-4">
            <span>Showing {filteredProducts.length} item(s)</span>
            {(selectedCategory !== 'all' || searchQuery || inStockOnly) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                  setInStockOnly(false);
                }}
                className="text-aura-goldDark hover:underline font-medium text-xs sm:text-sm"
              >
                Clear all filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product, idx) => {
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
      ) : (
        /* Compact, intentional empty state */
        <div className="bg-white rounded-2xl border border-aura-border p-8 sm:p-10 text-center max-w-xl mx-auto shadow-subtle">
          <div className="w-12 h-12 rounded-full bg-aura-accentBg mx-auto flex items-center justify-center text-aura-gold mb-3">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-lg font-bold text-aura-textPrimary mb-1.5">
            {searchQuery ? 'No items found' : 'New products coming soon'}
          </h3>
          <p className="text-xs sm:text-sm text-aura-textSecondary max-w-md mx-auto leading-relaxed mb-6">
            {searchQuery 
              ? 'Try checking your spelling or clearing the search box to browse all items.' 
              : 'We are currently updating our catalog with fresh items. Please message us on WhatsApp to check available designs, prices, and stock.'}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="px-5 py-2.5 bg-aura-cream border border-aura-border text-aura-textPrimary rounded-full text-xs sm:text-sm font-medium hover:bg-aura-accentBg transition-colors"
              >
                Clear search
              </button>
            )}
            <a
              href={`https://wa.me/91${whatsAppNumber}?text=${encodeURIComponent(`Hi Thirika Aura, I am looking for items in your ${selectedCategory !== 'all' ? selectedCategory : 'shop'} collection.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-full text-xs sm:text-sm font-semibold transition-colors tactile-button flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Enquire on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
