import React from 'react';
import { Metadata } from 'next';
import { Star, MessageSquare } from 'lucide-react';
import { getProductReviews, getSiteSettings } from '@/lib/db';
import Link from 'next/link';

export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return {
    title: `Approved Reviews | ${settings.businessName}`,
    description: 'Read authentic customer ratings and feedback for Thirika Aura.',
  };
}

export default async function ReviewsPage() {
  const [reviews, settings] = await Promise.all([
    getProductReviews(undefined, { approvedOnly: true }),
    getSiteSettings(),
  ]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="text-xs uppercase tracking-[0.25em] text-aura-gold font-semibold block mb-2">
          Customer Transparency
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-aura-textPrimary mb-3">
          Customer Ratings & Reviews
        </h1>
        <p className="text-sm sm:text-base text-aura-textSecondary leading-relaxed">
          We take pride in genuine, verified customer experiences. All reviews are submitted by real patrons and reviewed before publication.
        </p>
        <div className="w-16 h-0.5 bg-aura-gold mx-auto mt-4 rounded-full" />
      </div>

      {reviews.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="p-6 sm:p-8 bg-white rounded-2xl border border-aura-border shadow-subtle flex flex-col justify-between tactile-card"
            >
              <div>
                <div className="flex items-center gap-1.5 mb-3.5 text-amber-500">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className={`w-4 h-4 ${
                        s <= rev.rating ? 'fill-amber-400 text-amber-400' : 'text-neutral-300'
                      }`}
                    />
                  ))}
                </div>
                {rev.comment ? (
                  <p className="text-sm sm:text-base text-aura-textSecondary leading-relaxed mb-6 italic">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                ) : (
                  <p className="text-sm text-aura-textMuted italic mb-6">
                    Rated {rev.rating} out of 5 stars.
                  </p>
                )}
              </div>
              <div className="pt-4 border-t border-aura-borderLight flex items-center justify-between text-xs text-aura-textMuted">
                <span className="font-semibold text-aura-textPrimary">{rev.authorName}</span>
                <span>
                  {new Date(rev.createdAt).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-aura-border p-12 text-center max-w-lg mx-auto shadow-subtle">
          <MessageSquare className="w-12 h-12 text-aura-gold mx-auto mb-3" />
          <h2 className="font-serif text-xl font-bold text-aura-textPrimary mb-2">
            No Public Reviews Yet
          </h2>
          <p className="text-sm text-aura-textSecondary mb-6 leading-relaxed">
            Patron reviews will appear here once verified. To rate an item you have purchased, visit its product page.
          </p>
          <Link
            href="/shop"
            className="px-6 py-3 bg-aura-gold hover:bg-aura-goldDark text-white text-sm font-semibold rounded-full transition-colors shadow-subtle tactile-button"
          >
            Explore Collections
          </Link>
        </div>
      )}
    </div>
  );
}
