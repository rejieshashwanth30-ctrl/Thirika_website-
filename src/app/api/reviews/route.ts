import { NextRequest, NextResponse } from 'next/server';
import { submitReview } from '@/lib/db';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { productId, authorName, rating, comment, honeypot } = body;

    // Spam protection check (honeypot field should be empty)
    if (honeypot) {
      return NextResponse.json({ success: true, message: 'Review received' });
    }

    if (!productId || typeof rating !== 'number' || rating < 1 || rating > 5) {
      return NextResponse.json(
        { error: 'Valid product and 1-5 star rating are required' },
        { status: 400 }
      );
    }

    const saved = await submitReview({
      productId,
      authorName: (authorName || '').trim() || 'Patron',
      rating,
      comment: (comment || '').trim().slice(0, 500), // sanitize max length
    });

    return NextResponse.json({
      success: true,
      message: 'Thank you! Your rating has been received and will appear after moderation.',
      review: saved,
    });
  } catch (error) {
    console.error('API review submission error:', error);
    return NextResponse.json({ error: 'Failed to submit review' }, { status: 500 });
  }
}
