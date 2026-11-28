import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { createClient } from '@supabase/supabase-js';
import { Product, ProductReview, SiteSettings, StitchingEnquiry } from '@/types';

// Check if Supabase credentials are configured
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = 
  process.env.SUPABASE_SERVICE_ROLE_KEY || 
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

const isSupabaseConfigured = Boolean(
  supabaseUrl && 
  supabaseKey && 
  !supabaseUrl.includes('placeholder') &&
  !supabaseUrl.includes('your-project')
);

// Create server-side Supabase client if configured
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseKey!, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    })
  : null;

// Local fallback store path
const DATA_DIR = path.join(process.cwd(), '.data');
const DATA_FILE = path.join(DATA_DIR, 'store.json');

const DEFAULT_SETTINGS: SiteSettings = {
  businessName: 'Thirika Aura',
  tagline: 'Elevate Your Everyday Aura',
  whatsAppNumber: '9363578091',
  whatsAppCountryCode: '91',
  youtubeUrl: 'https://youtube.com/@thirikaaura?si=py1T0u6R2CHd42Mo',
  aboutStory: 'Thirika Aura is an independent business started in 2026. We offer antique jewellery, 1 gram gold jewellery, hair extensions, aari work, blouse stitching, and poooja things.',
  aboutValues: 'We believe in good quality materials, honest pricing, and friendly service for every customer.',
  contactEmail: '',
  contactAddress: '',
  deliveryInfo: 'Orders are confirmed directly on WhatsApp. Delivery charges and delivery time are shared when your order is confirmed.',
  returnPolicy: 'Please check your items when they arrive. If you have any questions or concerns, please message us on WhatsApp with photos within 48 hours.',
  serviceArea: 'Courier shipping across India. Blouse stitching consultations coordinated on WhatsApp.',
  faqs: [
    {
      question: 'How do I place an order?',
      answer: 'Browse our collections, choose your options, and click "Order on WhatsApp" or add items to your cart. A pre-filled WhatsApp message will open for you to send to our team to confirm.'
    },
    {
      question: 'What is 1 gram gold jewellery?',
      answer: 'It is micro-gold plated jewellery made with traditional designs that gives you the look and feel of gold for daily wear and festive occasions.'
    },
    {
      question: 'How does blouse stitching work?',
      answer: 'Visit our Blouse Stitching page and enter your preferred blouse style and notes. When WhatsApp opens, you can share reference pictures, fabrics, and exact measurements with our tailor.'
    },
    {
      question: 'Can I order multiple items together?',
      answer: 'Yes! Add items to your Cart and click "Order Cart on WhatsApp". A single message listing all your chosen products, quantities, and subtotal will be generated.'
    }
  ]
};

interface LocalStore {
  products: Product[];
  reviews: ProductReview[];
  settings: SiteSettings;
  enquiries: StitchingEnquiry[];
}

function ensureDataStore(): LocalStore {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DATA_FILE)) {
      const initial: LocalStore = {
        products: [], // starts empty per requirements (no fake items)
        reviews: [],
        settings: DEFAULT_SETTINGS,
        enquiries: [],
      };
      fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2), 'utf8');
      return initial;
    }
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return {
      products: parsed.products || [],
      reviews: parsed.reviews || [],
      settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) },
      enquiries: parsed.enquiries || [],
    };
  } catch (error) {
    console.error('Error reading local data store:', error);
    return {
      products: [],
      reviews: [],
      settings: DEFAULT_SETTINGS,
      enquiries: [],
    };
  }
}

function saveLocalStore(data: LocalStore) {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch (error) {
    console.error('Error saving local data store:', error);
  }
}

// ============================================================================
// DATA ACCESS FUNCTIONS (with automatic Supabase or Local Store resolution)
// ============================================================================

export async function getProducts(options?: {
  publishedOnly?: boolean;
  category?: string;
  featuredOnly?: boolean;
}): Promise<Product[]> {
  const publishedOnly = options?.publishedOnly ?? true;

  if (isSupabaseConfigured && supabase) {
    try {
      let query = supabase
        .from('products')
        .select(`
          id, name, slug, category, description, price,
          is_published, is_featured, in_stock, display_order,
          options, created_at, updated_at,
          product_images(id, url, alt_text, display_order)
        `)
        .order('display_order', { ascending: true })
        .order('created_at', { ascending: false });

      if (publishedOnly) {
        query = query.eq('is_published', true);
      }
      if (options?.category) {
        if (options.category === 'one-gram-gold' || options.category === 'jewellery') {
          query = query.in('category', ['one-gram-gold', 'jewellery']);
        } else if (options.category === 'pooja-things' || options.category === 'sambirani') {
          query = query.in('category', ['pooja-things', 'sambirani']);
        } else {
          query = query.eq('category', options.category);
        }
      }
      if (options?.featuredOnly) {
        query = query.eq('is_featured', true);
      }

      const { data, error } = await query;
      if (error) throw error;

      return (data || []).map((p: any) => ({
        id: p.id,
        name: p.name,
        slug: p.slug,
        category: p.category,
        description: p.description,
        price: Number(p.price),
        isPublished: p.is_published,
        isFeatured: p.is_featured,
        inStock: p.in_stock,
        displayOrder: p.display_order,
        options: p.options || [],
        images: (p.product_images || []).map((img: any) => ({
          id: img.id,
          url: img.url,
          altText: img.alt_text,
          displayOrder: img.display_order,
        })),
        createdAt: p.created_at,
        updatedAt: p.updated_at,
      }));
    } catch (e) {
      console.warn('Supabase products fetch failed, using local store:', e);
    }
  }

  // Local store fallback
  const store = ensureDataStore();
  let list = store.products;

  if (publishedOnly) {
    list = list.filter((p) => p.isPublished);
  }
  if (options?.category) {
    if (options.category === 'one-gram-gold' || options.category === 'jewellery') {
      list = list.filter((p) => p.category === 'one-gram-gold' || p.category === 'jewellery');
    } else if (options.category === 'pooja-things' || options.category === 'sambirani') {
      list = list.filter((p) => p.category === 'pooja-things' || p.category === 'sambirani');
    } else {
      list = list.filter((p) => p.category === options.category);
    }
  }
  if (options?.featuredOnly) {
    list = list.filter((p) => p.isFeatured);
  }

  return list.sort((a, b) => a.displayOrder - b.displayOrder);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('products')
        .select(`
          id, name, slug, category, description, price,
          is_published, is_featured, in_stock, display_order,
          options, created_at, updated_at,
          product_images(id, url, alt_text, display_order)
        `)
        .eq('slug', slug)
        .single();

      if (!error && data) {
        return {
          id: data.id,
          name: data.name,
          slug: data.slug,
          category: data.category,
          description: data.description,
          price: Number(data.price),
          isPublished: data.is_published,
          isFeatured: data.is_featured,
          inStock: data.in_stock,
          displayOrder: data.display_order,
          options: data.options || [],
          images: (data.product_images || []).map((img: any) => ({
            id: img.id,
            url: img.url,
            altText: img.alt_text,
            displayOrder: img.display_order,
          })),
          createdAt: data.created_at,
          updatedAt: data.updated_at,
        };
      }
    } catch (e) {
      console.warn('Supabase product query error:', e);
    }
  }

  const store = ensureDataStore();
  return store.products.find((p) => p.slug === slug) || null;
}

export async function saveProduct(productData: Partial<Product> & { name: string; price: number; category: any }): Promise<Product> {
  const id = productData.id || crypto.randomUUID();
  const now = new Date().toISOString();

  const newProduct: Product = {
    id,
    name: productData.name,
    slug: productData.slug || productData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
    category: productData.category,
    description: productData.description || '',
    price: Number(productData.price),
    isPublished: productData.isPublished ?? true,
    isFeatured: productData.isFeatured ?? false,
    inStock: productData.inStock ?? true,
    displayOrder: productData.displayOrder ?? 0,
    options: productData.options || [],
    images: productData.images || [],
    createdAt: productData.createdAt || now,
    updatedAt: now,
  };

  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('products').upsert({
      id: newProduct.id,
      name: newProduct.name,
      slug: newProduct.slug,
      category: newProduct.category,
      description: newProduct.description,
      price: newProduct.price,
      is_published: newProduct.isPublished,
      is_featured: newProduct.isFeatured,
      in_stock: newProduct.inStock,
      display_order: newProduct.displayOrder,
      options: newProduct.options,
      updated_at: newProduct.updatedAt,
    });

    if (error) {
      console.error('Supabase saveProduct error:', error);
      throw new Error(`Database error saving product: ${error.message}`);
    }

    if (newProduct.images && newProduct.images.length > 0) {
      // Clear existing image links for this product
      const { error: delError } = await supabase.from('product_images').delete().eq('product_id', newProduct.id);
      if (delError) {
        console.warn('Supabase delete old product images warning:', delError);
      }

      const imageInserts = newProduct.images.map((img, idx) => ({
        id: img.id || crypto.randomUUID(),
        product_id: newProduct.id,
        url: img.url,
        alt_text: img.altText || newProduct.name,
        display_order: idx,
      }));

      const { error: imgError } = await supabase.from('product_images').insert(imageInserts);
      if (imgError) {
        console.error('Supabase saveProduct image error:', imgError);
        throw new Error(`Database error saving product photos: ${imgError.message}`);
      }
    }
  } else {
    throw new Error('Supabase is not configured. Please check your Supabase environment variables.');
  }

  // Also update local store as secondary cache
  try {
    const store = ensureDataStore();
    const existingIdx = store.products.findIndex((p) => p.id === id);
    if (existingIdx >= 0) {
      store.products[existingIdx] = newProduct;
    } else {
      store.products.unshift(newProduct);
    }
    saveLocalStore(store);
  } catch (storeErr) {
    console.warn('Local store update warning:', storeErr);
  }

  return newProduct;
}

export async function deleteProduct(id: string): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) {
      console.error('Supabase deleteProduct error:', error);
      throw new Error(`Database error deleting product: ${error.message}`);
    }
  } else {
    throw new Error('Supabase is not configured.');
  }

  try {
    const store = ensureDataStore();
    store.products = store.products.filter((p) => p.id !== id);
    saveLocalStore(store);
  } catch {}

  return true;
}

// ============================================================================
// REVIEWS
// ============================================================================

export async function getProductReviews(productId?: string, options?: { approvedOnly?: boolean }): Promise<ProductReview[]> {
  const approvedOnly = options?.approvedOnly ?? true;

  if (isSupabaseConfigured && supabase) {
    try {
      let query = supabase
        .from('product_reviews')
        .select('*')
        .order('created_at', { ascending: false });

      if (productId) {
        query = query.eq('product_id', productId);
      }
      if (approvedOnly) {
        query = query.eq('status', 'approved');
      }

      const { data, error } = await query;
      if (!error && data) {
        return data.map((r: any) => ({
          id: r.id,
          productId: r.product_id,
          authorName: r.author_name,
          rating: r.rating,
          comment: r.comment,
          status: r.status,
          createdAt: r.created_at,
        }));
      }
    } catch (e) {
      console.warn('Supabase reviews query error:', e);
    }
  }

  const store = ensureDataStore();
  let reviews = store.reviews;
  if (productId) {
    reviews = reviews.filter((r) => r.productId === productId);
  }
  if (approvedOnly) {
    reviews = reviews.filter((r) => r.status === 'approved');
  }
  return reviews;
}

export async function submitReview(review: {
  productId: string;
  authorName: string;
  rating: number;
  comment?: string;
}): Promise<ProductReview> {
  const id = crypto.randomUUID();
  const newReview: ProductReview = {
    id,
    productId: review.productId,
    authorName: review.authorName.trim() || 'Verified Customer',
    rating: Math.min(5, Math.max(1, Math.round(review.rating))),
    comment: (review.comment || '').trim(),
    status: 'pending', // Always pending by default per instructions
    createdAt: new Date().toISOString(),
  };

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from('product_reviews').insert({
        id: newReview.id,
        product_id: newReview.productId,
        author_name: newReview.authorName,
        rating: newReview.rating,
        comment: newReview.comment,
        status: 'pending',
      });
    } catch (e) {
      console.warn('Supabase submitReview error:', e);
    }
  }

  const store = ensureDataStore();
  store.reviews.unshift(newReview);
  saveLocalStore(store);

  return newReview;
}

export async function updateReviewStatus(reviewId: string, status: 'approved' | 'hidden' | 'pending'): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from('product_reviews').update({ status }).eq('id', reviewId);
    } catch (e) {
      console.warn('Supabase updateReviewStatus error:', e);
    }
  }

  const store = ensureDataStore();
  const review = store.reviews.find((r) => r.id === reviewId);
  if (review) {
    review.status = status;
    saveLocalStore(store);
    return true;
  }
  return false;
}

export async function deleteReview(reviewId: string): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from('product_reviews').delete().eq('id', reviewId);
    } catch (e) {
      console.warn('Supabase deleteReview error:', e);
    }
  }

  const store = ensureDataStore();
  store.reviews = store.reviews.filter((r) => r.id !== reviewId);
  saveLocalStore(store);
  return true;
}

// ============================================================================
// SITE SETTINGS
// ============================================================================

export async function getSiteSettings(): Promise<SiteSettings> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('site_settings')
        .select('*')
        .eq('id', 'default')
        .single();

      if (!error && data) {
        return {
          businessName: data.business_name,
          tagline: data.tagline,
          whatsAppNumber: data.whatsapp_number,
          whatsAppCountryCode: data.whatsapp_country_code,
          youtubeUrl: data.youtube_url,
          aboutStory: data.about_story,
          aboutValues: data.about_values,
          contactEmail: data.contact_email || '',
          contactAddress: data.contact_address || '',
          deliveryInfo: data.delivery_info,
          returnPolicy: data.return_policy,
          serviceArea: data.service_area,
          faqs: data.faqs || DEFAULT_SETTINGS.faqs,
        };
      }
    } catch (e) {
      console.warn('Supabase settings query error:', e);
    }
  }

  const store = ensureDataStore();
  return store.settings;
}

export async function saveSiteSettings(settings: Partial<SiteSettings>): Promise<SiteSettings> {
  const store = ensureDataStore();
  const updated: SiteSettings = {
    ...store.settings,
    ...settings,
  };

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from('site_settings').upsert({
        id: 'default',
        business_name: updated.businessName,
        tagline: updated.tagline,
        whatsapp_number: updated.whatsAppNumber,
        whatsapp_country_code: updated.whatsAppCountryCode,
        youtube_url: updated.youtubeUrl,
        about_story: updated.aboutStory,
        aboutValues: updated.aboutValues,
        contact_email: updated.contactEmail,
        contact_address: updated.contactAddress,
        delivery_info: updated.deliveryInfo,
        return_policy: updated.returnPolicy,
        service_area: updated.serviceArea,
        faqs: updated.faqs,
        updated_at: new Date().toISOString(),
      });
    } catch (e) {
      console.warn('Supabase saveSiteSettings error:', e);
    }
  }

  store.settings = updated;
  saveLocalStore(store);
  return updated;
}

// ============================================================================
// STITCHING ENQUIRIES
// ============================================================================

export async function submitStitchingEnquiry(data: {
  customerName: string;
  contactNumber: string;
  blouseType: string;
  measurementsOrNotes?: string;
  preferredDate?: string;
}): Promise<StitchingEnquiry> {
  const id = crypto.randomUUID();
  const enquiry: StitchingEnquiry = {
    id,
    customerName: data.customerName.trim(),
    contactNumber: data.contactNumber.trim(),
    blouseType: data.blouseType.trim(),
    measurementsOrNotes: (data.measurementsOrNotes || '').trim(),
    preferredDate: (data.preferredDate || '').trim(),
    status: 'new',
    createdAt: new Date().toISOString(),
  };

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from('stitching_enquiries').insert({
        id: enquiry.id,
        customer_name: enquiry.customerName,
        contact_number: enquiry.contactNumber,
        blouse_type: enquiry.blouseType,
        measurements_or_notes: enquiry.measurementsOrNotes,
        preferred_date: enquiry.preferredDate,
        status: enquiry.status,
      });
    } catch (e) {
      console.warn('Supabase submitStitchingEnquiry error:', e);
    }
  }

  const store = ensureDataStore();
  store.enquiries.unshift(enquiry);
  saveLocalStore(store);

  return enquiry;
}

export async function getStitchingEnquiries(): Promise<StitchingEnquiry[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('stitching_enquiries')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data) {
        return data.map((e: any) => ({
          id: e.id,
          customerName: e.customer_name,
          contactNumber: e.contact_number,
          blouseType: e.blouse_type,
          measurementsOrNotes: e.measurements_or_notes || '',
          preferredDate: e.preferred_date || '',
          status: e.status,
          createdAt: e.created_at,
        }));
      }
    } catch (err) {
      console.warn('Supabase getStitchingEnquiries error:', err);
    }
  }

  const store = ensureDataStore();
  return store.enquiries;
}
