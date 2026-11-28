'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Package, 
  Star, 
  MessageSquare, 
  Settings, 
  LogOut, 
  Plus, 
  Edit3, 
  Trash2, 
  Eye, 
  EyeOff, 
  Check, 
  X, 
  Upload, 
  ExternalLink,
  MessageCircle,
  AlertCircle,
  CheckCircle,
  HelpCircle,
  Scissors,
  Menu
} from 'lucide-react';
import { Product, ProductReview, SiteSettings, StitchingEnquiry, ProductCategory } from '@/types';
import { formatRupee, slugify } from '@/lib/utils';

interface AdminDashboardProps {
  initialProducts: Product[];
  initialSettings: SiteSettings;
  initialReviews: ProductReview[];
  initialEnquiries: StitchingEnquiry[];
}

export default function AdminDashboard({
  initialProducts,
  initialSettings,
  initialReviews,
  initialEnquiries,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'products' | 'reviews' | 'enquiries' | 'settings'>('products');
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [settings, setSettings] = useState<SiteSettings>(initialSettings);
  const [reviews, setReviews] = useState<ProductReview[]>(initialReviews);
  const [enquiries, setEnquiries] = useState<StitchingEnquiry[]>(initialEnquiries);

  // Notifications
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Product modal / editing
  const [isEditingProduct, setIsEditingProduct] = useState(false);
  const [savingProduct, setSavingProduct] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Partial<Product>>({
    name: '',
    slug: '',
    category: 'antique-jewellery',
    description: '',
    price: 0,
    isPublished: true,
    isFeatured: false,
    inStock: true,
    displayOrder: 0,
    options: [],
    images: [],
  });

  // Photo upload
  const [uploadingImage, setUploadingImage] = useState(false);

  const showToast = (text: string, type: 'success' | 'error' = 'success') => {
    setStatusMessage({ type, text });
    setTimeout(() => setStatusMessage(null), 4000);
  };

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    window.location.reload();
  };

  // --------------------------------------------------------------------------
  // PRODUCT ACTIONS
  // --------------------------------------------------------------------------

  const handleOpenAddProduct = () => {
    setCurrentProduct({
      id: '',
      name: '',
      slug: '',
      category: 'antique-jewellery',
      description: '',
      price: 0,
      isPublished: true, // Default published
      isFeatured: false,
      inStock: true,
      displayOrder: products.length,
      options: [],
      images: [],
    });
    setIsEditingProduct(true);
  };

  const handleOpenEditProduct = (prod: Product) => {
    setCurrentProduct({ ...prod });
    setIsEditingProduct(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentProduct.name || !currentProduct.category) {
      showToast('Product name and category are required', 'error');
      return;
    }

    setSavingProduct(true);
    try {
      const slug = currentProduct.slug ? slugify(currentProduct.slug) : slugify(currentProduct.name);
      const payload = {
        ...currentProduct,
        slug,
        price: Number(currentProduct.price) || 0,
      };

      const res = await fetch('/api/admin/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save product');

      // Re-sync entire catalogue directly from Supabase
      try {
        const listRes = await fetch('/api/admin/products');
        if (listRes.ok) {
          const listData = await listRes.json();
          if (Array.isArray(listData.products)) {
            setProducts(listData.products);
          }
        }
      } catch {
        // Fallback to optimistic state
        const saved = data.product;
        setProducts((prev) => {
          const idx = prev.findIndex((p) => p.id === saved.id);
          if (idx >= 0) {
            const updated = [...prev];
            updated[idx] = saved;
            return updated;
          }
          return [saved, ...prev];
        });
      }

      setIsEditingProduct(false);
      showToast(`Product "${data.product.name}" saved and published successfully`);
    } catch (err: any) {
      showToast(err.message, 'error');
    } finally {
      setSavingProduct(false);
    }
  };

  const handleDeleteProduct = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to permanently delete "${name}"?`)) return;

    try {
      const res = await fetch(`/api/admin/products?id=${id}`, { method: 'DELETE' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Failed to delete product');

      setProducts((prev) => prev.filter((p) => p.id !== id));
      showToast(`Product "${name}" deleted`);
    } catch (err: any) {
      showToast(err.message, 'error');
    }
  };

  const handleToggleProductPublished = async (product: Product) => {
    try {
      const updated = { ...product, isPublished: !product.isPublished };
      const res = await fetch('/api/admin/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Update failed');

      setProducts((prev) => prev.map((p) => (p.id === product.id ? data.product || updated : p)));
      showToast(`"${product.name}" is now ${updated.isPublished ? 'Published' : 'Unpublished'}`);
    } catch (err: any) {
      showToast(err.message, 'error');
    }
  };

  const handleToggleProductStock = async (product: Product) => {
    try {
      const updated = { ...product, inStock: !product.inStock };
      const res = await fetch('/api/admin/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Update failed');

      setProducts((prev) => prev.map((p) => (p.id === product.id ? data.product || updated : p)));
      showToast(`"${product.name}" marked as ${updated.inStock ? 'In Stock' : 'Out of Stock'}`);
    } catch (err: any) {
      showToast(err.message, 'error');
    }
  };

  // Image Upload handler
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');

      const newImage = {
        id: `img_${Date.now()}`,
        url: data.url,
        altText: currentProduct.name || 'Thirika Aura product photo',
        displayOrder: (currentProduct.images || []).length,
      };

      setCurrentProduct((prev) => ({
        ...prev,
        images: [...(prev.images || []), newImage],
      }));

      showToast('Photo uploaded to gallery. Click "Save Product" below to publish.');
    } catch (err: any) {
      showToast(err.message, 'error');
    } finally {
      setUploadingImage(false);
      e.target.value = '';
    }
  };

  const handleRemoveImage = (index: number) => {
    setCurrentProduct((prev) => ({
      ...prev,
      images: (prev.images || []).filter((_, idx) => idx !== index),
    }));
  };

  // Options builder helper
  const handleAddOption = () => {
    setCurrentProduct((prev) => ({
      ...prev,
      options: [...(prev.options || []), { name: '', values: [] }],
    }));
  };

  const handleUpdateOption = (index: number, name: string, valuesStr: string) => {
    const values = valuesStr.split(',').map((v) => v.trim()).filter(Boolean);
    setCurrentProduct((prev) => {
      const options = [...(prev.options || [])];
      options[index] = { name, values };
      return { ...prev, options };
    });
  };

  const handleRemoveOption = (index: number) => {
    setCurrentProduct((prev) => ({
      ...prev,
      options: (prev.options || []).filter((_, idx) => idx !== index),
    }));
  };

  // --------------------------------------------------------------------------
  // REVIEW ACTIONS
  // --------------------------------------------------------------------------

  const handleUpdateReviewStatus = async (id: string, status: 'approved' | 'hidden' | 'pending') => {
    try {
      const res = await fetch('/api/admin/reviews', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      });
      if (!res.ok) throw new Error('Failed to update review status');

      setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
      showToast(`Review marked as ${status}`);
    } catch (err: any) {
      showToast(err.message, 'error');
    }
  };

  const handleDeleteReview = async (id: string) => {
    if (!confirm('Are you sure you want to delete this review?')) return;

    try {
      const res = await fetch(`/api/admin/reviews?id=${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete review');

      setReviews((prev) => prev.filter((r) => r.id !== id));
      showToast('Review deleted');
    } catch (err: any) {
      showToast(err.message, 'error');
    }
  };

  // --------------------------------------------------------------------------
  // SETTINGS ACTIONS
  // --------------------------------------------------------------------------

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update settings');

      setSettings(data.settings);
      showToast('Settings saved successfully');
    } catch (err: any) {
      showToast(err.message, 'error');
    }
  };

  const handleAddFaq = () => {
    setSettings((prev) => ({
      ...prev,
      faqs: [...(prev.faqs || []), { question: '', answer: '' }],
    }));
  };

  const handleUpdateFaq = (index: number, question: string, answer: string) => {
    setSettings((prev) => {
      const faqs = [...(prev.faqs || [])];
      faqs[index] = { question, answer };
      return { ...prev, faqs };
    });
  };

  const handleRemoveFaq = (index: number) => {
    setSettings((prev) => ({
      ...prev,
      faqs: (prev.faqs || []).filter((_, idx) => idx !== index),
    }));
  };

  const pendingReviewsCount = reviews.filter((r) => r.status === 'pending').length;

  return (
    <div className="min-h-screen bg-aura-cream pb-20">
      {/* Dedicated Admin Header */}
      <div className="bg-[#201B18] text-white sticky top-0 z-30 shadow-subtle border-b border-aura-gold/20">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between">
          {/* Brand & Title - strictly non-wrapping */}
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden bg-white border border-aura-gold/50 p-0.5 flex-shrink-0">
              <Image
                src="/images/thirika-aura-logo.jpg"
                alt="Logo"
                width={36}
                height={36}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <span className="font-serif text-xs sm:text-sm font-semibold tracking-wider block text-white truncate">
                THIRIKA AURA
              </span>
              <span className="text-[9px] sm:text-[10px] text-aura-goldLight tracking-widest uppercase font-medium">
                Owner Administration
              </span>
            </div>
          </div>

          {/* Header Controls */}
          <div className="flex items-center gap-1.5 sm:gap-3 flex-shrink-0">
            {/* View Live Website Button */}
            <Link
              href="/"
              target="_blank"
              title="Open customer storefront in a new tab"
              className="text-xs text-aura-cream/90 hover:text-white flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full border border-white/15 hover:border-aura-gold/50 bg-white/5 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-aura-goldLight flex-shrink-0" />
              <span className="hidden sm:inline">Live Website</span>
            </Link>

            {/* Logout Action */}
            <button
              type="button"
              onClick={handleLogout}
              title="Sign out of owner dashboard"
              className="text-xs bg-red-950/60 hover:bg-red-900/80 text-red-200 border border-red-700/40 p-2 sm:px-3 sm:py-1.5 rounded-full flex items-center gap-1.5 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>

            {/* Mobile Menu Hamburger Drawer Trigger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-aura-cream hover:text-white rounded-lg hover:bg-white/10 transition-colors"
              aria-label={mobileMenuOpen ? 'Close admin navigation' : 'Open admin navigation'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-aura-goldLight" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer Overlay */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#1B1614] border-t border-white/10 px-4 py-3 space-y-1 shadow-dropdown animate-fadeIn">
            <button
              type="button"
              onClick={() => { setActiveTab('products'); setMobileMenuOpen(false); }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                activeTab === 'products' ? 'bg-aura-gold text-white' : 'text-aura-cream/80 hover:bg-white/5'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Package className="w-4 h-4" />
                <span>Product Catalog</span>
              </span>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-white/15">
                {products.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => { setActiveTab('reviews'); setMobileMenuOpen(false); }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                activeTab === 'reviews' ? 'bg-aura-gold text-white' : 'text-aura-cream/80 hover:bg-white/5'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Star className="w-4 h-4" />
                <span>Customer Reviews</span>
              </span>
              {pendingReviewsCount > 0 ? (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-400 text-neutral-900">
                  {pendingReviewsCount} pending
                </span>
              ) : (
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-white/15">
                  {reviews.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => { setActiveTab('enquiries'); setMobileMenuOpen(false); }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                activeTab === 'enquiries' ? 'bg-aura-gold text-white' : 'text-aura-cream/80 hover:bg-white/5'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Scissors className="w-4 h-4" />
                <span>Stitching Enquiries</span>
              </span>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-white/15">
                {enquiries.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => { setActiveTab('settings'); setMobileMenuOpen(false); }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                activeTab === 'settings' ? 'bg-aura-gold text-white' : 'text-aura-cream/80 hover:bg-white/5'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Settings className="w-4 h-4" />
                <span>Store Settings & Links</span>
              </span>
            </button>
          </div>
        )}

        {/* Desktop Tab Navigation Pills */}
        <div className="hidden lg:flex max-w-7xl mx-auto px-6 border-t border-white/10 gap-2 py-2.5">
          <button
            type="button"
            onClick={() => setActiveTab('products')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-2 ${
              activeTab === 'products'
                ? 'bg-aura-gold text-white shadow-subtle'
                : 'text-aura-cream/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <Package className="w-3.5 h-3.5" />
            <span>Products ({products.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('reviews')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-2 ${
              activeTab === 'reviews'
                ? 'bg-aura-gold text-white shadow-subtle'
                : 'text-aura-cream/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <Star className="w-3.5 h-3.5" />
            <span>Reviews</span>
            {pendingReviewsCount > 0 && (
              <span className="bg-amber-400 text-neutral-900 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {pendingReviewsCount} pending
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('enquiries')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-2 ${
              activeTab === 'enquiries'
                ? 'bg-aura-gold text-white shadow-subtle'
                : 'text-aura-cream/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <Scissors className="w-3.5 h-3.5" />
            <span>Stitching Enquiries ({enquiries.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-2 ${
              activeTab === 'settings'
                ? 'bg-aura-gold text-white shadow-subtle'
                : 'text-aura-cream/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <Settings className="w-3.5 h-3.5" />
            <span>Settings & Links</span>
          </button>
        </div>
      </div>

      {/* Status Alert Toast */}
      {statusMessage && (
        <div className="container mx-auto px-4 sm:px-6 pt-4">
          <div
            className={`p-3.5 rounded-xl border text-xs font-medium flex items-center gap-2 shadow-card ${
              statusMessage.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-red-50 border-red-200 text-red-800'
            }`}
          >
            {statusMessage.type === 'success' ? (
              <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
            )}
            <span>{statusMessage.text}</span>
          </div>
        </div>
      )}

      {/* Main Workspace Content */}
      <div className="container mx-auto px-4 sm:px-6 pt-6">
        {/* ================================================================= */}
        {/* TAB 1: PRODUCTS                                                   */}
        {/* ================================================================= */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-3 bg-white p-4 sm:p-5 rounded-2xl border border-aura-border shadow-subtle">
              <div>
                <h2 className="font-serif text-base sm:text-lg font-bold text-aura-textPrimary flex items-center gap-2">
                  <span>Product Catalog</span>
                  <span className="text-xs font-normal text-aura-textMuted bg-aura-cream px-2.5 py-0.5 rounded-full border border-aura-borderLight">
                    {products.length} {products.length === 1 ? 'item' : 'items'}
                  </span>
                </h2>
                <p className="text-xs text-aura-textSecondary mt-0.5 hidden sm:block">
                  Create, edit, upload photos, and publish your offerings
                </p>
              </div>

              <button
                type="button"
                onClick={handleOpenAddProduct}
                className="px-4 py-2 sm:px-5 sm:py-2.5 bg-aura-gold hover:bg-aura-goldDark text-white text-xs font-semibold rounded-full transition-colors flex items-center gap-1.5 shadow-subtle flex-shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>Add Product</span>
              </button>
            </div>

            {/* Products List / Cards */}
            {products.length === 0 ? (
              <div className="bg-white rounded-2xl border border-aura-border p-6 sm:p-8 text-center shadow-subtle max-w-md mx-auto my-4">
                <div className="w-12 h-12 rounded-full bg-aura-cream border border-aura-gold/30 flex items-center justify-center mx-auto mb-3">
                  <Package className="w-6 h-6 text-aura-gold" />
                </div>
                <h3 className="font-serif text-base font-bold text-aura-textPrimary mb-1">
                  No Products in Catalog Yet
                </h3>
                <p className="text-xs text-aura-textSecondary max-w-xs mx-auto mb-5 leading-relaxed">
                  Add your first piece to publish it on the shop and WhatsApp order system.
                </p>
                <button
                  type="button"
                  onClick={handleOpenAddProduct}
                  className="px-5 py-2.5 bg-aura-gold hover:bg-aura-goldDark text-white text-xs font-semibold rounded-full transition-colors shadow-subtle inline-flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Create First Product</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {products.map((prod) => (
                  <div
                    key={prod.id}
                    className="p-4 bg-white rounded-xl border border-aura-border shadow-subtle flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start gap-3 mb-3">
                        <div className="relative w-16 h-16 rounded-lg bg-aura-cream border border-aura-borderLight overflow-hidden flex-shrink-0">
                          {prod.images && prod.images.length > 0 ? (
                            <Image
                              src={prod.images[0].url}
                              alt={prod.name}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-aura-gold/40 text-[10px] font-serif">
                              No Photo
                            </div>
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <span className="text-[10px] uppercase tracking-wider text-aura-gold font-bold block">
                            {prod.category === 'antique-jewellery'
                              ? 'Antique Jewellery'
                              : prod.category === 'one-gram-gold' || prod.category === 'jewellery'
                              ? '1 Gram Gold Jewellery'
                              : prod.category === 'hair-extensions'
                              ? 'Hair Extensions'
                              : prod.category === 'aari-work'
                              ? 'Aari Work'
                              : prod.category === 'blouse-stitching'
                              ? 'Blouse Stitching'
                              : prod.category === 'pooja-things' || prod.category === 'sambirani'
                              ? 'Poooja Things'
                              : 'General'}
                          </span>
                          <h4 className="font-serif text-sm font-bold text-aura-textPrimary truncate">
                            {prod.name}
                          </h4>
                          <span className="text-xs font-bold text-aura-goldDark block mt-0.5">
                            {formatRupee(prod.price)}
                          </span>
                        </div>
                      </div>

                      {/* Status Badges */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                            prod.isPublished
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-neutral-100 text-neutral-600 border border-neutral-200'
                          }`}
                        >
                          {prod.isPublished ? 'Published' : 'Draft / Unpublished'}
                        </span>

                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                            prod.inStock
                              ? 'bg-blue-50 text-blue-700 border border-blue-200'
                              : 'bg-red-50 text-red-700 border border-red-200'
                          }`}
                        >
                          {prod.inStock ? 'In Stock' : 'Out of Stock'}
                        </span>

                        {prod.isFeatured && (
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                            Featured
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="pt-3 border-t border-aura-borderLight flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleToggleProductPublished(prod)}
                          title={prod.isPublished ? 'Unpublish' : 'Publish'}
                          className="p-1.5 rounded hover:bg-aura-cream text-aura-textSecondary hover:text-aura-textPrimary"
                        >
                          {prod.isPublished ? <Eye className="w-4 h-4 text-emerald-600" /> : <EyeOff className="w-4 h-4 text-neutral-400" />}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleProductStock(prod)}
                          title="Toggle Stock Status"
                          className="px-2 py-1 text-[11px] font-medium border border-aura-border rounded hover:bg-aura-cream"
                        >
                          {prod.inStock ? 'Mark OOS' : 'Restock'}
                        </button>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleOpenEditProduct(prod)}
                          className="p-1.5 rounded hover:bg-aura-cream text-aura-textSecondary hover:text-aura-textPrimary"
                          title="Edit Product"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProduct(prod.id, prod.name)}
                          className="p-1.5 rounded hover:bg-red-50 text-aura-textMuted hover:text-red-600"
                          title="Delete Product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 2: REVIEWS MODERATION                                         */}
        {/* ================================================================= */}
        {activeTab === 'reviews' && (
          <div className="space-y-6">
            <div className="bg-white p-5 rounded-2xl border border-aura-border shadow-subtle">
              <h2 className="font-serif text-lg font-bold text-aura-textPrimary">
                Review & Rating Moderation
              </h2>
              <p className="text-xs text-aura-textSecondary">
                Public visitors submit ratings as pending. Only approved reviews appear on your public store.
              </p>
            </div>

            {reviews.length === 0 ? (
              <div className="bg-white rounded-2xl border border-aura-border p-12 text-center shadow-subtle">
                <Star className="w-12 h-12 text-aura-gold mx-auto mb-3" />
                <h3 className="font-serif text-base font-bold text-aura-textPrimary mb-1">
                  No Submitted Ratings Yet
                </h3>
                <p className="text-xs text-aura-textSecondary max-w-sm mx-auto">
                  When customers leave feedback on product pages, their submissions will appear here for your review.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className={`p-5 rounded-xl border shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      rev.status === 'pending'
                        ? 'bg-amber-50/50 border-amber-200'
                        : rev.status === 'approved'
                        ? 'bg-white border-aura-border'
                        : 'bg-neutral-50 border-neutral-200 opacity-60'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="font-serif text-sm font-bold text-aura-textPrimary">
                          {rev.authorName}
                        </span>
                        <div className="flex items-center text-amber-500">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star
                              key={s}
                              className={`w-3.5 h-3.5 ${
                                s <= rev.rating ? 'fill-amber-400 text-amber-400' : 'text-neutral-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span
                          className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${
                            rev.status === 'approved'
                              ? 'bg-emerald-100 text-emerald-800'
                              : rev.status === 'pending'
                              ? 'bg-amber-200 text-amber-900'
                              : 'bg-neutral-200 text-neutral-800'
                          }`}
                        >
                          {rev.status}
                        </span>
                      </div>

                      {rev.comment && (
                        <p className="text-xs text-aura-textSecondary mb-2 max-w-xl">
                          “{rev.comment}”
                        </p>
                      )}

                      <span className="text-[11px] text-aura-textMuted">
                        Submitted on {new Date(rev.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 self-start sm:self-auto">
                      {rev.status !== 'approved' && (
                        <button
                          type="button"
                          onClick={() => handleUpdateReviewStatus(rev.id, 'approved')}
                          className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-full transition-colors flex items-center gap-1"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Approve</span>
                        </button>
                      )}

                      {rev.status !== 'hidden' && (
                        <button
                          type="button"
                          onClick={() => handleUpdateReviewStatus(rev.id, 'hidden')}
                          className="px-3.5 py-1.5 bg-neutral-200 hover:bg-neutral-300 text-neutral-800 text-xs font-semibold rounded-full transition-colors"
                        >
                          Hide
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => handleDeleteReview(rev.id)}
                        className="p-1.5 text-aura-textMuted hover:text-red-600 rounded"
                        title="Delete Review"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 3: STITCHING ENQUIRIES                                        */}
        {/* ================================================================= */}
        {activeTab === 'enquiries' && (
          <div className="space-y-6">
            <div className="bg-white p-5 rounded-2xl border border-aura-border shadow-subtle">
              <h2 className="font-serif text-lg font-bold text-aura-textPrimary">
                Blouse Stitching Enquiries
              </h2>
              <p className="text-xs text-aura-textSecondary">
                Customer submissions from the custom blouse stitching enquiry page
              </p>
            </div>

            {enquiries.length === 0 ? (
              <div className="bg-white rounded-2xl border border-aura-border p-12 text-center shadow-subtle">
                <Scissors className="w-12 h-12 text-aura-gold mx-auto mb-3" />
                <h3 className="font-serif text-base font-bold text-aura-textPrimary mb-1">
                  No Stitching Enquiries Yet
                </h3>
                <p className="text-xs text-aura-textSecondary max-w-sm mx-auto">
                  When customers fill out the blouse stitching form, their contact details and design notes will be listed here.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {enquiries.map((enq) => (
                  <div
                    key={enq.id}
                    className="p-5 bg-white rounded-xl border border-aura-border shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-serif text-base font-bold text-aura-textPrimary">
                          {enq.customerName}
                        </span>
                        <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">
                          {enq.contactNumber}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-aura-goldDark">
                        Style: {enq.blouseType}
                      </p>
                      {enq.measurementsOrNotes && (
                        <p className="text-xs text-aura-textSecondary italic">
                          Notes: {enq.measurementsOrNotes}
                        </p>
                      )}
                      {enq.preferredDate && (
                        <p className="text-xs text-aura-textMuted">
                          Preferred Date: {enq.preferredDate}
                        </p>
                      )}
                      <span className="text-[11px] text-aura-textMuted block pt-1">
                        Received on {new Date(enq.createdAt).toLocaleString()}
                      </span>
                    </div>

                    <a
                      href={`https://wa.me/91${enq.contactNumber.replace(/\D/g, '')}?text=${encodeURIComponent(`Hi ${enq.customerName}! Thank you for your blouse stitching enquiry with Thirika Aura regarding ${enq.blouseType}. We would love to assist you with measurements and design photos.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold rounded-full transition-colors flex items-center gap-2 self-start sm:self-auto shadow-subtle"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Message Patron</span>
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 4: SETTINGS & LINKS                                           */}
        {/* ================================================================= */}
        {activeTab === 'settings' && (
          <form onSubmit={handleSaveSettings} className="space-y-6 max-w-4xl">
            <div className="bg-white p-6 rounded-2xl border border-aura-border shadow-subtle space-y-6">
              <div>
                <h2 className="font-serif text-lg font-bold text-aura-textPrimary mb-1">
                  Business Links & Channels
                </h2>
                <p className="text-xs text-aura-textSecondary">
                  Real numbers and channels used across all WhatsApp buttons and media links
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-aura-textSecondary uppercase tracking-wider mb-1.5">
                    WhatsApp Number *
                  </label>
                  <input
                    type="text"
                    required
                    value={settings.whatsAppNumber}
                    onChange={(e) => setSettings({ ...settings, whatsAppNumber: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs rounded-lg border border-aura-border bg-white text-aura-textPrimary focus:outline-none focus:border-aura-gold"
                  />
                  <span className="text-[10px] text-aura-textMuted mt-1 block">
                    Format: 9363578091 (India +91 is prefixed automatically in wa.me links)
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-aura-textSecondary uppercase tracking-wider mb-1.5">
                    YouTube Channel URL *
                  </label>
                  <input
                    type="url"
                    required
                    value={settings.youtubeUrl}
                    onChange={(e) => setSettings({ ...settings, youtubeUrl: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs rounded-lg border border-aura-border bg-white text-aura-textPrimary focus:outline-none focus:border-aura-gold"
                  />
                  <span className="text-[10px] text-aura-textMuted mt-1 block">
                    Opens when customers click &ldquo;Visit our YouTube channel&rdquo;
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-aura-borderLight">
                <div>
                  <label className="block text-xs font-semibold text-aura-textSecondary uppercase tracking-wider mb-1.5">
                    Contact Email (Optional)
                  </label>
                  <input
                    type="email"
                    value={settings.contactEmail || ''}
                    onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs rounded-lg border border-aura-border bg-white text-aura-textPrimary focus:outline-none focus:border-aura-gold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-aura-textSecondary uppercase tracking-wider mb-1.5">
                    Location / Service Area
                  </label>
                  <input
                    type="text"
                    value={settings.serviceArea || ''}
                    onChange={(e) => setSettings({ ...settings, serviceArea: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs rounded-lg border border-aura-border bg-white text-aura-textPrimary focus:outline-none focus:border-aura-gold"
                  />
                </div>
              </div>
            </div>

            {/* Brand Story & Policies */}
            <div className="bg-white p-6 rounded-2xl border border-aura-border shadow-subtle space-y-5">
              <h2 className="font-serif text-lg font-bold text-aura-textPrimary mb-1">
                Content & Policies
              </h2>

              <div>
                <label className="block text-xs font-semibold text-aura-textSecondary uppercase tracking-wider mb-1.5">
                  About Story
                </label>
                <textarea
                  rows={3}
                  value={settings.aboutStory}
                  onChange={(e) => setSettings({ ...settings, aboutStory: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs rounded-lg border border-aura-border bg-white text-aura-textPrimary focus:outline-none focus:border-aura-gold"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-aura-textSecondary uppercase tracking-wider mb-1.5">
                  Shipping & Delivery Information
                </label>
                <textarea
                  rows={3}
                  value={settings.deliveryInfo}
                  onChange={(e) => setSettings({ ...settings, deliveryInfo: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs rounded-lg border border-aura-border bg-white text-aura-textPrimary focus:outline-none focus:border-aura-gold"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-aura-textSecondary uppercase tracking-wider mb-1.5">
                  Return & Exchange Policy
                </label>
                <textarea
                  rows={3}
                  value={settings.returnPolicy}
                  onChange={(e) => setSettings({ ...settings, returnPolicy: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs rounded-lg border border-aura-border bg-white text-aura-textPrimary focus:outline-none focus:border-aura-gold"
                />
              </div>
            </div>

            {/* FAQs */}
            <div className="bg-white p-6 rounded-2xl border border-aura-border shadow-subtle space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-serif text-lg font-bold text-aura-textPrimary">
                    Frequently Asked Questions
                  </h2>
                  <p className="text-xs text-aura-textSecondary">
                    Displayed on the public FAQ page
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleAddFaq}
                  className="px-4 py-1.5 bg-aura-cream hover:bg-aura-accentBg border border-aura-border rounded-full text-xs font-semibold text-aura-goldDark transition-colors"
                >
                  + Add Question
                </button>
              </div>

              <div className="space-y-4 pt-2">
                {(settings.faqs || []).map((faq, idx) => (
                  <div key={idx} className="p-4 bg-aura-cream/40 rounded-xl border border-aura-borderLight space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-aura-textPrimary">Q{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveFaq(idx)}
                        className="text-aura-textMuted hover:text-red-600 text-xs"
                      >
                        Remove
                      </button>
                    </div>
                    <input
                      type="text"
                      value={faq.question}
                      placeholder="Question..."
                      onChange={(e) => handleUpdateFaq(idx, e.target.value, faq.answer)}
                      className="w-full px-3 py-1.5 text-xs rounded border border-aura-border bg-white text-aura-textPrimary"
                    />
                    <textarea
                      rows={2}
                      value={faq.answer}
                      placeholder="Answer..."
                      onChange={(e) => handleUpdateFaq(idx, faq.question, e.target.value)}
                      className="w-full px-3 py-1.5 text-xs rounded border border-aura-border bg-white text-aura-textPrimary"
                    />
                  </div>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="px-8 py-3 bg-aura-gold hover:bg-aura-goldDark text-white text-xs font-semibold uppercase tracking-wider rounded-full shadow-subtle transition-all"
            >
              Save Settings
            </button>
          </form>
        )}
      </div>

      {/* =================================================================== */}
      {/* ADD / EDIT PRODUCT MODAL                                            */}
      {/* =================================================================== */}
      {isEditingProduct && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-aura-border max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-aura-borderLight">
              <h3 className="font-serif text-lg font-bold text-aura-textPrimary">
                {currentProduct.id ? 'Edit Product' : 'Add New Product'}
              </h3>
              <button
                type="button"
                onClick={() => setIsEditingProduct(false)}
                className="p-1 rounded-full text-aura-textMuted hover:text-aura-textPrimary"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-5">
              {/* Name & Category */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-aura-textSecondary uppercase tracking-wider mb-1.5">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={currentProduct.name}
                    onChange={(e) => setCurrentProduct({ ...currentProduct, name: e.target.value })}
                    placeholder="e.g. Antique Lakshmi Coin Necklace"
                    className="w-full px-3.5 py-2 text-xs rounded-lg border border-aura-border bg-white text-aura-textPrimary focus:outline-none focus:border-aura-gold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-aura-textSecondary uppercase tracking-wider mb-1.5">
                    Category *
                  </label>
                  <select
                    value={currentProduct.category}
                    onChange={(e) => setCurrentProduct({ ...currentProduct, category: e.target.value as ProductCategory })}
                    className="w-full px-3.5 py-2 text-xs rounded-lg border border-aura-border bg-white text-aura-textPrimary focus:outline-none focus:border-aura-gold cursor-pointer"
                  >
                    <option value="antique-jewellery">Antique Jewellery</option>
                    <option value="one-gram-gold">1 Gram Gold Jewellery</option>
                    <option value="hair-extensions">Hair Extensions</option>
                    <option value="aari-work">Aari Work</option>
                    <option value="blouse-stitching">Blouse Stitching</option>
                    <option value="pooja-things">Poooja Things</option>
                  </select>
                </div>
              </div>

              {/* Price & Slug */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-aura-textSecondary uppercase tracking-wider mb-1.5">
                    Price (₹ INR) *
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={currentProduct.price}
                    onChange={(e) => setCurrentProduct({ ...currentProduct, price: parseFloat(e.target.value) || 0 })}
                    placeholder="e.g. 1499"
                    className="w-full px-3.5 py-2 text-xs rounded-lg border border-aura-border bg-white text-aura-textPrimary focus:outline-none focus:border-aura-gold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-aura-textSecondary uppercase tracking-wider mb-1.5">
                    Custom Slug (Optional)
                  </label>
                  <input
                    type="text"
                    value={currentProduct.slug}
                    onChange={(e) => setCurrentProduct({ ...currentProduct, slug: e.target.value })}
                    placeholder="auto-generated from name if empty"
                    className="w-full px-3.5 py-2 text-xs rounded-lg border border-aura-border bg-white text-aura-textPrimary focus:outline-none focus:border-aura-gold"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-semibold text-aura-textSecondary uppercase tracking-wider mb-1.5">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={currentProduct.description}
                  onChange={(e) => setCurrentProduct({ ...currentProduct, description: e.target.value })}
                  placeholder="Detail traditional craft, finish, dimensions, or fragrance notes..."
                  className="w-full px-3.5 py-2 text-xs rounded-lg border border-aura-border bg-white text-aura-textPrimary focus:outline-none focus:border-aura-gold"
                />
              </div>

              {/* Photo Upload & Gallery */}
              <div className="pt-2">
                <label className="block text-xs font-semibold text-aura-textSecondary uppercase tracking-wider mb-2">
                  Product Photos
                </label>

                {/* Upload Input */}
                <div className="flex items-center gap-3 mb-3">
                  <label className="px-4 py-2 bg-aura-cream hover:bg-aura-accentBg border border-aura-border rounded-lg text-xs font-semibold text-aura-goldDark cursor-pointer transition-colors flex items-center gap-2">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploadingImage ? 'Uploading...' : 'Upload Image File'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      disabled={uploadingImage}
                      className="hidden"
                    />
                  </label>
                  <span className="text-[11px] text-aura-textMuted">
                    Max 5MB (JPG, PNG, WebP)
                  </span>
                </div>

                {/* Uploaded Images Preview Grid */}
                {(currentProduct.images || []).length > 0 && (
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 pt-2">
                    {(currentProduct.images || []).map((img, idx) => (
                      <div key={idx} className="relative aspect-square rounded-lg border border-aura-border overflow-hidden group bg-aura-cream">
                        <Image src={img.url} alt={img.altText} fill className="object-cover" />
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(idx)}
                          className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="w-3 h-3" />
                        </button>
                        {idx === 0 && (
                          <span className="absolute bottom-1 left-1 bg-black/70 text-white text-[9px] px-1 rounded">
                            Primary
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Product Options (e.g. Color, Length, Pack Size) */}
              <div className="pt-2">
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-semibold text-aura-textSecondary uppercase tracking-wider">
                    Product Options (Color, Size, Fragrance)
                  </label>
                  <button
                    type="button"
                    onClick={handleAddOption}
                    className="text-xs text-aura-goldDark font-semibold hover:underline"
                  >
                    + Add Option
                  </button>
                </div>

                {(currentProduct.options || []).map((opt, idx) => (
                  <div key={idx} className="p-3 bg-aura-cream/50 rounded-lg border border-aura-borderLight mb-2 flex items-center gap-3">
                    <input
                      type="text"
                      placeholder="e.g. Color or Pack Size"
                      value={opt.name}
                      onChange={(e) => handleUpdateOption(idx, e.target.value, (opt.values || []).join(', '))}
                      className="w-1/3 px-2.5 py-1.5 text-xs rounded border border-aura-border bg-white"
                    />
                    <input
                      type="text"
                      placeholder="Values separated by commas: Ruby, Emerald"
                      value={(opt.values || []).join(', ')}
                      onChange={(e) => handleUpdateOption(idx, opt.name, e.target.value)}
                      className="flex-1 px-2.5 py-1.5 text-xs rounded border border-aura-border bg-white"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveOption(idx)}
                      className="text-aura-textMuted hover:text-red-600 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Toggles: Published, Featured, In-Stock */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-aura-borderLight">
                <label className="flex items-center gap-2 text-xs font-medium text-aura-textPrimary cursor-pointer">
                  <input
                    type="checkbox"
                    checked={currentProduct.isPublished}
                    onChange={(e) => setCurrentProduct({ ...currentProduct, isPublished: e.target.checked })}
                    className="w-4 h-4 rounded text-aura-gold focus:ring-aura-gold"
                  />
                  <span>Published</span>
                </label>

                <label className="flex items-center gap-2 text-xs font-medium text-aura-textPrimary cursor-pointer">
                  <input
                    type="checkbox"
                    checked={currentProduct.inStock}
                    onChange={(e) => setCurrentProduct({ ...currentProduct, inStock: e.target.checked })}
                    className="w-4 h-4 rounded text-aura-gold focus:ring-aura-gold"
                  />
                  <span>In Stock</span>
                </label>

                <label className="flex items-center gap-2 text-xs font-medium text-aura-textPrimary cursor-pointer">
                  <input
                    type="checkbox"
                    checked={currentProduct.isFeatured}
                    onChange={(e) => setCurrentProduct({ ...currentProduct, isFeatured: e.target.checked })}
                    className="w-4 h-4 rounded text-aura-gold focus:ring-aura-gold"
                  />
                  <span>Featured Piece</span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-aura-borderLight">
                <button
                  type="button"
                  onClick={() => setIsEditingProduct(false)}
                  disabled={savingProduct}
                  className="px-5 py-2.5 text-xs text-aura-textSecondary hover:text-aura-textPrimary disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingProduct || uploadingImage}
                  className="px-6 py-2.5 bg-aura-gold hover:bg-aura-goldDark disabled:opacity-50 text-white text-xs font-semibold rounded-full shadow-subtle transition-colors flex items-center gap-1.5"
                >
                  {savingProduct ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Saving Product...</span>
                    </>
                  ) : (
                    <span>Save Product</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
