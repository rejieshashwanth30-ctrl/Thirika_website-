import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/locales/LanguageContext';
import { CartProvider } from '@/lib/CartContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import { getSiteSettings } from '@/lib/db';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const title = `${settings.businessName} — Antique Jewellery, 1 Gram Gold, Hair Extensions, Aari Work, Blouse Stitching & Poooja Things`;
  const description = settings.tagline || settings.aboutStory;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: `%s | ${settings.businessName}`,
    },
    description,
    keywords: [
      'antique jewellery',
      '1 gram gold jewellery',
      'hair extensions',
      'aari work',
      'blouse stitching',
      'poooja things',
      'dhoop cups',
      'Thirika Aura',
      'Indian bridal jewellery',
    ],
    authors: [{ name: 'Thirika Aura' }],
    creator: 'Thirika Aura',
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url: process.env.NEXT_PUBLIC_SITE_URL || 'https://thirikaaura.com',
      title,
      description,
      siteName: settings.businessName,
      images: [
        {
          url: '/images/thirika-aura-logo.jpg',
          width: 800,
          height: 800,
          alt: 'Thirika Aura Logo',
        },
      ],
    },
    icons: {
      icon: '/images/thirika-aura-logo.jpg',
      apple: '/images/thirika-aura-logo.jpg',
    },
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();

  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col bg-aura-cream text-aura-textPrimary font-sans antialiased selection:bg-aura-gold/20 selection:text-aura-goldDark">
        <LanguageProvider>
          <CartProvider>
            <Header settings={settings} />
            <main className="flex-1">{children}</main>
            <Footer settings={settings} />
            <CartDrawer settings={settings} />
          </CartProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
