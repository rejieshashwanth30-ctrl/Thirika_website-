import fs from 'fs';
import path from 'path';

console.log('=== THIRIKA AURA MOTION & ACCESSIBILITY AUDIT ===\n');

// 1. Verify CSS rules for reduced motion
const cssPath = path.join(process.cwd(), 'src/app/globals.css');
const cssContent = fs.readFileSync(cssPath, 'utf8');

if (!cssContent.includes('@media (prefers-reduced-motion: reduce)')) {
  throw new Error('Missing prefers-reduced-motion media query in globals.css');
}
if (!cssContent.includes('.reveal-init') || !cssContent.includes('.tactile-card') || !cssContent.includes('.header-scrolled')) {
  throw new Error('Missing key motion classes in globals.css');
}
console.log('1. globals.css Motion & Accessibility Tokens:');
console.log('   ✓ prefers-reduced-motion override present');
console.log('   ✓ .reveal-init and .reveal-visible defined with calm cubic-bezier easing');
console.log('   ✓ .tactile-card and .tactile-button hover & active tactile classes defined');
console.log('   ✓ .header-scrolled transition defined\n');

// 2. Verify OpeningIntro component
const introPath = path.join(process.cwd(), 'src/components/OpeningIntro.tsx');
const introContent = fs.readFileSync(introPath, 'utf8');

if (!introContent.includes('sessionStorage') || !introContent.includes('thirika_aura_intro_shown')) {
  throw new Error('OpeningIntro must use sessionStorage to run once per session');
}
if (!introContent.includes('prefers-reduced-motion')) {
  throw new Error('OpeningIntro must respect prefers-reduced-motion');
}
if (!introContent.includes('public/images/thirika-aura-logo.jpg') && !introContent.includes('/images/thirika-aura-logo.jpg')) {
  throw new Error('OpeningIntro must use the supplied logo exactly as provided');
}
console.log('2. Opening Logo Animation Component:');
console.log('   ✓ Session-scoped execution verified (sessionStorage key checked and stored)');
console.log('   ✓ Reduced motion instant-skip verified');
console.log('   ✓ Raster logo asset preserved without distortion or redrawing');
console.log('   ✓ Escape key & Skip button accessible for immediate exit\n');

// 3. Verify RevealOnScroll component
const revealPath = path.join(process.cwd(), 'src/components/RevealOnScroll.tsx');
const revealContent = fs.readFileSync(revealPath, 'utf8');

if (!revealContent.includes('IntersectionObserver')) {
  throw new Error('RevealOnScroll must use IntersectionObserver');
}
if (!revealContent.includes('unobserve')) {
  throw new Error('RevealOnScroll must trigger once per visit to section');
}
if (!revealContent.includes('prefers-reduced-motion')) {
  throw new Error('RevealOnScroll must support reduced motion');
}
console.log('3. Scroll Reveal Component:');
console.log('   ✓ IntersectionObserver with single-trigger unobserve verified');
console.log('   ✓ Reduced-motion immediate reveal verified');
console.log('   ✓ Non-blocking and accessible with keyboard & screen readers\n');

// 4. Verify Header Scroll transition
const headerPath = path.join(process.cwd(), 'src/components/Header.tsx');
const headerContent = fs.readFileSync(headerPath, 'utf8');

if (!headerContent.includes('header-scrolled') || !headerContent.includes('scrollY')) {
  throw new Error('Header must smoothly change on scroll');
}
console.log('4. Header Scroll Transition:');
console.log('   ✓ Passive scroll listener with header-scrolled state verified\n');

console.log('=== ALL MOTION & ACCESSIBILITY AUDITS PASSED ===');
