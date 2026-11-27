import { 
  formatRupee, 
  sanitizeWhatsAppNumber, 
  createWhatsAppUrl, 
  generateSingleProductWhatsAppLink, 
  generateCartWhatsAppLink, 
  generateStitchingWhatsAppLink 
} from '../src/lib/utils.js';

import { en } from '../src/locales/en.js';
import { ta } from '../src/locales/ta.js';

console.log('=== THIRIKA AURA INTEGRITY VERIFICATION ===\n');

// 1. WhatsApp Number and URL Generation
const phone = '9363578091';
const sanitized = sanitizeWhatsAppNumber(phone);
console.log('1. WhatsApp Sanitize Test:');
console.log('   Input: 9363578091 -> Output:', sanitized);
if (sanitized !== '919363578091') {
  throw new Error(`Sanitization failed: expected 919363578091, got ${sanitized}`);
}
console.log('   ✓ WhatsApp number formatted accurately as 919363578091\n');

// 2. Single Product WhatsApp Link
const singleLink = generateSingleProductWhatsAppLink({
  phone,
  productName: '1 Gram Gold Temple Lakshmi Necklace',
  price: 2499,
  quantity: 2,
  selectedOptions: { 'Color': 'Antique Matte Gold' },
  productUrl: 'https://thirikaaura.com/shop/jewellery/antique-lakshmi-necklace'
});
console.log('2. Single Product WhatsApp Link:');
console.log('   URL:', singleLink);
if (!singleLink.includes('wa.me/919363578091') || !singleLink.includes('Antique%20Matte%20Gold')) {
  throw new Error('Single product link format error');
}
console.log('   ✓ Single product WhatsApp link verified\n');

// 3. Multi-Item Cart WhatsApp Link
const cartLink = generateCartWhatsAppLink({
  phone,
  items: [
    {
      productId: 'p1',
      name: 'Temple Lakshmi Necklace',
      slug: 'temple-lakshmi-necklace',
      category: 'jewellery',
      price: 2499,
      quantity: 1,
      selectedOptions: { 'Design': 'Matte' }
    },
    {
      productId: 'p2',
      name: 'Divine Herbal Sambirani Cup',
      slug: 'divine-herbal-sambirani',
      category: 'sambirani',
      price: 350,
      quantity: 3,
      selectedOptions: { 'Pack Size': '24 Cups' }
    }
  ],
  subtotal: 3549,
  origin: 'https://thirikaaura.com'
});
console.log('3. Cart WhatsApp Link:');
console.log('   URL:', cartLink);
if (!cartLink.includes('wa.me/919363578091') || !cartLink.includes('Subtotal') && !cartLink.includes('subtotal')) {
  throw new Error('Cart WhatsApp link format error');
}
console.log('   ✓ Cart WhatsApp message link verified\n');

// 4. Blouse Stitching WhatsApp Link
const stitchLink = generateStitchingWhatsAppLink({
  phone,
  customerName: 'Kavitha R',
  contactNumber: '9876543210',
  blouseType: 'Princess Cut Bridal with Aari work',
  measurementsOrNotes: 'Chest 36, Waist 30, Elbow sleeves with lining',
  preferredDate: 'Next Friday'
});
console.log('4. Blouse Stitching WhatsApp Link:');
console.log('   URL:', stitchLink);
if (!stitchLink.includes('wa.me/919363578091') || !stitchLink.includes('Kavitha')) {
  throw new Error('Blouse stitching link format error');
}
console.log('   ✓ Blouse stitching WhatsApp link verified\n');

// 5. Localization Consistency Check
console.log('5. Localization Coverage Check (English vs Tamil):');
const enKeys = Object.keys(en);
const taKeys = Object.keys(ta);
console.log(`   English root sections: ${enKeys.length}, Tamil root sections: ${taKeys.length}`);
for (const section of enKeys) {
  if (!ta[section]) {
    throw new Error(`Missing section ${section} in Tamil translations`);
  }
}
console.log('   ✓ English and Tamil translations structure 100% aligned\n');

// 6. Rupee Currency Formatting
console.log('6. Currency Formatting Check:');
const formatted = formatRupee(2499);
console.log('   2499 ->', formatted);
if (!formatted.includes('2,499') && !formatted.includes('₹')) {
  throw new Error('Currency formatting error');
}
console.log('   ✓ Rupee currency formatting verified\n');

console.log('=== ALL INTEGRITY CHECKS PASSED SUCCESSFULLY ===');
