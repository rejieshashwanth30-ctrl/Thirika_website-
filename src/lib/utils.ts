import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { CartItem } from '@/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format monetary amount in Indian Rupees (₹)
 */
export function formatRupee(amount: number): string {
  if (isNaN(amount) || amount === 0) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Clean and format phone number for WhatsApp wa.me links
 * Default Indian country code is 91
 */
export function sanitizeWhatsAppNumber(number: string, countryCode = '91'): string {
  if (!number) return '';
  const digitsOnly = number.replace(/\D/g, '');
  if (digitsOnly.startsWith(countryCode)) {
    return digitsOnly;
  }
  return `${countryCode}${digitsOnly}`;
}

/**
 * Generate a WhatsApp click-to-chat URL with pre-filled message
 */
export function createWhatsAppUrl(phone: string, message: string): string {
  const sanitized = sanitizeWhatsAppNumber(phone);
  if (!sanitized) return '#';
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${sanitized}?text=${encoded}`;
}

/**
 * Generate single-product WhatsApp order link
 */
export function generateSingleProductWhatsAppLink(params: {
  phone: string;
  productName: string;
  price: number;
  quantity: number;
  selectedOptions?: Record<string, string>;
  productUrl: string;
}): string {
  const { phone, productName, price, quantity, selectedOptions, productUrl } = params;
  
  const optionsList = selectedOptions && Object.keys(selectedOptions).length > 0
    ? Object.entries(selectedOptions).map(([k, v]) => `${k}: ${v}`).join(', ')
    : '';

  const optionsText = optionsList ? ` (${optionsList})` : '';
  const subtotal = price * quantity;

  const message = `Hi Thirika Aura! I’m interested in ordering:
• ${productName}${optionsText} — Qty: ${quantity} — ${formatRupee(price)}
Product: ${productUrl}
Estimated subtotal: ${formatRupee(subtotal)}

Please let me know how to proceed with payment and delivery. Thank you!`;

  return createWhatsAppUrl(phone, message);
}

/**
 * Generate multi-item Cart WhatsApp order link
 */
export function generateCartWhatsAppLink(params: {
  phone: string;
  items: CartItem[];
  subtotal: number;
  origin: string;
}): string {
  const { phone, items, subtotal, origin } = params;

  if (!items || items.length === 0) {
    return createWhatsAppUrl(phone, 'Hi Thirika Aura! I would like to inquire about your products.');
  }

  const itemsFormatted = items
    .map((item, index) => {
      const optionsStr = item.selectedOptions && Object.keys(item.selectedOptions).length > 0
        ? ` (${Object.entries(item.selectedOptions).map(([k, v]) => `${k}: ${v}`).join(', ')})`
        : '';
      const itemUrl = `${origin}/shop/${item.category}/${item.slug}`;
      return `${index + 1}. ${item.name}${optionsStr}
   Qty: ${item.quantity} × ${formatRupee(item.price)} = ${formatRupee(item.price * item.quantity)}
   Link: ${itemUrl}`;
    })
    .join('\n\n');

  const message = `Hi Thirika Aura! I’m interested in placing an order for the following items from my cart:

${itemsFormatted}

Estimated subtotal: ${formatRupee(subtotal)}

Please confirm item availability, shipping options, and payment details. Thank you!`;

  return createWhatsAppUrl(phone, message);
}

/**
 * Generate Blouse Stitching enquiry WhatsApp link
 */
export function generateStitchingWhatsAppLink(params: {
  phone: string;
  customerName: string;
  contactNumber: string;
  blouseType: string;
  measurementsOrNotes?: string;
  preferredDate?: string;
}): string {
  const { phone, customerName, contactNumber, blouseType, measurementsOrNotes, preferredDate } = params;

  let message = `Hi Thirika Aura! I would like to enquire about your Custom Blouse Stitching service:

• Customer Name: ${customerName}
• Contact Number: ${contactNumber}
• Blouse Type / Design: ${blouseType}`;

  if (measurementsOrNotes && measurementsOrNotes.trim()) {
    message += `\n• Notes & Measurements: ${measurementsOrNotes.trim()}`;
  }

  if (preferredDate && preferredDate.trim()) {
    message += `\n• Preferred Date / Urgency: ${preferredDate.trim()}`;
  }

  message += `\n\n(I will share any reference design or fabric photo directly in this chat.)`;

  return createWhatsAppUrl(phone, message);
}

/**
 * Generate clean URL slug from string
 */
export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-');
}
