export type ProductCategory = 
  | 'antique-jewellery'
  | 'one-gram-gold'
  | 'jewellery' // preserved for legacy compatibility
  | 'hair-extensions'
  | 'aari-work'
  | 'blouse-stitching'
  | 'pooja-things'
  | 'sambirani'; // mapped to pooja-things for legacy compatibility

export interface ProductOption {
  name: string; // e.g. "Design", "Color", "Length", "Pack Size"
  values: string[]; // e.g. ["Antique Ruby", "Emerald Green"], ["Small", "Large"]
}

export interface ProductImage {
  id: string;
  url: string;
  altText: string;
  displayOrder: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  description: string;
  price: number; // in INR (₹)
  isPublished: boolean;
  isFeatured: boolean;
  inStock: boolean;
  displayOrder: number;
  options: ProductOption[];
  images: ProductImage[];
  createdAt: string;
  updatedAt: string;
}

export type ReviewStatus = 'pending' | 'approved' | 'hidden';

export interface ProductReview {
  id: string;
  productId: string;
  productName?: string;
  authorName: string;
  rating: number; // 1 to 5
  comment: string;
  status: ReviewStatus;
  createdAt: string;
}

export interface SiteSettings {
  businessName: string;
  tagline: string;
  whatsAppNumber: string; // "9363578091"
  whatsAppCountryCode: string; // "91"
  youtubeUrl: string; // "https://youtube.com/@thirikaaura?si=py1T0u6R2CHd42Mo"
  aboutStory: string;
  aboutValues: string;
  contactEmail: string;
  contactAddress: string;
  deliveryInfo: string;
  returnPolicy: string;
  serviceArea: string;
  faqs: Array<{ question: string; answer: string }>;
}

export interface StitchingEnquiry {
  id: string;
  customerName: string;
  contactNumber: string;
  blouseType: string;
  measurementsOrNotes: string;
  preferredDate: string;
  status: 'new' | 'contacted' | 'completed';
  createdAt: string;
}

export interface CartItem {
  productId: string;
  name: string;
  slug: string;
  category: ProductCategory;
  price: number;
  quantity: number;
  selectedOptions: Record<string, string>;
  image?: string;
}
