'use client';

import React, { useState } from 'react';
import { Star, MessageSquare, CheckCircle, ShieldCheck } from 'lucide-react';
import { ProductReview } from '@/types';
import { useLanguage } from '@/locales/LanguageContext';

interface ReviewSectionProps {
  productId: string;
  initialReviews: ProductReview[];
}

export default function ReviewSection({ productId, initialReviews }: ReviewSectionProps) {
  const { t } = useLanguage();
  const [reviews, setReviews] = useState<ProductReview[]>(initialReviews);
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [authorName, setAuthorName] = useState('');
  const [comment, setComment] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const approvedReviews = reviews.filter((r) => r.status === 'approved');
  const totalApproved = approvedReviews.length;
  const avgRating = totalApproved > 0
    ? (approvedReviews.reduce((sum, r) => sum + r.rating, 0) / totalApproved).toFixed(1)
    : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating < 1 || rating > 5) {
      setErrorMsg('Please select a rating between 1 and 5 stars.');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId,
          authorName,
          rating,
          comment,
          honeypot,
        }),
      });

      if (!res.ok) throw new Error('Submission failed');

      setSubmittedMessage(true);
      setShowForm(false);
      setComment('');
      setAuthorName('');
    } catch (err) {
      setErrorMsg('Unable to submit rating at this time. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-aura-border p-6 sm:p-8 shadow-subtle">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-aura-borderLight">
        <div>
          <h3 className="font-serif text-xl font-bold text-aura-textPrimary">
            {t.product.ratingsTitle}
          </h3>
          <div className="flex items-center gap-2 mt-1.5">
            {avgRating ? (
              <>
                <div className="flex items-center text-amber-500">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-4 h-4 ${
                        star <= Math.round(Number(avgRating))
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-neutral-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm font-bold text-aura-textPrimary">{avgRating}</span>
                <span className="text-xs text-aura-textMuted">
                  ({totalApproved} approved {totalApproved === 1 ? 'rating' : 'ratings'})
                </span>
              </>
            ) : (
              <span className="text-xs text-aura-textMuted">
                {t.product.noReviewsYet}
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowForm(!showForm)}
          className="px-5 py-2.5 bg-aura-cream hover:bg-aura-accentBg border border-aura-gold/40 text-aura-goldDark rounded-full text-xs font-semibold tracking-wide transition-all self-start sm:self-auto tactile-button"
        >
          {showForm ? t.common.close : t.product.writeReview}
        </button>
      </div>

      {/* Confirmation message after submission */}
      {submittedMessage && (
        <div className="mt-6 p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
          <p>{t.product.reviewSubmittedMsg}</p>
        </div>
      )}

      {/* Rating Submission Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="mt-6 p-5 bg-aura-cream/60 rounded-xl border border-aura-borderLight space-y-4 animate-fadeIn">
          <h4 className="font-serif text-sm font-semibold text-aura-textPrimary">
            {t.product.writeReview}
          </h4>

          {/* Star selector */}
          <div>
            <label className="block text-xs font-medium text-aura-textSecondary mb-1.5">
              {t.product.yourRating} *
            </label>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="p-1 focus:outline-none"
                  aria-label={`${star} star`}
                >
                  <Star
                    className={`w-6 h-6 transition-colors ${
                      star <= (hoverRating || rating)
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-neutral-300'
                    }`}
                  />
                </button>
              ))}
              <span className="ml-2 text-xs font-medium text-aura-textSecondary">
                {rating} / 5
              </span>
            </div>
          </div>

          {/* Name */}
          <div>
            <label className="block text-xs font-medium text-aura-textSecondary mb-1">
              {t.product.yourName} (Optional)
            </label>
            <input
              type="text"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder="e.g. Priya S."
              className="w-full px-3.5 py-2 text-xs rounded-lg border border-aura-border bg-white text-aura-textPrimary focus:outline-none focus:border-aura-gold"
            />
          </div>

          {/* Comment */}
          <div>
            <label className="block text-xs font-medium text-aura-textSecondary mb-1">
              {t.product.yourReview}
            </label>
            <textarea
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share details about the craftsmanship, finish, or fragrance..."
              className="w-full px-3.5 py-2 text-xs rounded-lg border border-aura-border bg-white text-aura-textPrimary focus:outline-none focus:border-aura-gold"
            />
          </div>

          {/* Honeypot field for anti-spam */}
          <div className="hidden" aria-hidden="true">
            <input
              type="text"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          {errorMsg && (
            <p className="text-xs text-red-600">{errorMsg}</p>
          )}

          <div className="flex items-center gap-3 pt-1">
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2 bg-aura-gold hover:bg-aura-goldDark text-white text-xs font-semibold rounded-full transition-colors disabled:opacity-50"
            >
              {submitting ? t.common.loading : t.product.submitReview}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 text-aura-textMuted hover:text-aura-textPrimary text-xs transition-colors"
            >
              {t.common.cancel}
            </button>
          </div>
        </form>
      )}

      {/* Approved Reviews List */}
      <div className="mt-6 space-y-4">
        {approvedReviews.length === 0 ? (
          <p className="text-xs text-aura-textMuted italic py-4 text-center">
            {t.product.noReviewsYet}
          </p>
        ) : (
          approvedReviews.map((rev) => (
            <div key={rev.id} className="p-5 rounded-xl bg-aura-cream/40 border border-aura-borderLight">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-aura-textPrimary">
                  {rev.authorName}
                </span>
                <span className="text-xs text-aura-textMuted">
                  {new Date(rev.createdAt).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </span>
              </div>

              <div className="flex items-center gap-1 mb-2.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-4 h-4 ${
                      star <= rev.rating ? 'fill-amber-400 text-amber-400' : 'text-neutral-300'
                    }`}
                  />
                ))}
              </div>

              {rev.comment && (
                <p className="text-sm text-aura-textSecondary leading-relaxed">
                  {rev.comment}
                </p>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
