import React from 'react';
import { Metadata } from 'next';
import { verifyAdminSession } from '@/lib/auth';
import { getProducts, getSiteSettings, getProductReviews, getStitchingEnquiries } from '@/lib/db';
import AdminDashboard from './AdminDashboard';
import AdminLogin from './AdminLogin';

export const metadata: Metadata = {
  title: 'Owner Admin Portal | Thirika Aura',
  robots: {
    index: false,
    follow: false,
  },
};

export const revalidate = 0;

export default async function AdminPage() {
  const isAuthorized = await verifyAdminSession();

  if (!isAuthorized) {
    return <AdminLogin />;
  }

  const [products, settings, reviews, enquiries] = await Promise.all([
    getProducts({ publishedOnly: false }),
    getSiteSettings(),
    getProductReviews(undefined, { approvedOnly: false }),
    getStitchingEnquiries(),
  ]);

  return (
    <AdminDashboard
      initialProducts={products}
      initialSettings={settings}
      initialReviews={reviews}
      initialEnquiries={enquiries}
    />
  );
}
