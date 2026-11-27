import { NextRequest, NextResponse } from 'next/server';
import { submitStitchingEnquiry } from '@/lib/db';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { customerName, contactNumber, blouseType, measurementsOrNotes, preferredDate, honeypot } = body;

    // Spam honeypot
    if (honeypot) {
      return NextResponse.json({ success: true });
    }

    if (!customerName || !contactNumber || !blouseType) {
      return NextResponse.json(
        { error: 'Name, contact number, and blouse type are required' },
        { status: 400 }
      );
    }

    const saved = await submitStitchingEnquiry({
      customerName,
      contactNumber,
      blouseType,
      measurementsOrNotes,
      preferredDate,
    });

    return NextResponse.json({ success: true, enquiry: saved });
  } catch (error) {
    console.error('API enquiry submission error:', error);
    return NextResponse.json({ error: 'Failed to record enquiry' }, { status: 500 });
  }
}
