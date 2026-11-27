import { NextRequest, NextResponse } from 'next/server';
import { 
  verifyAdminPassword, 
  createAdminToken, 
  getAdminCookieOptions, 
  checkRateLimit, 
  recordFailedAttempt, 
  resetRateLimit 
} from '@/lib/auth';
import { createClient as createSupabaseServerClient } from '@/utils/supabase/server';

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get('x-forwarded-for') || req.ip || '127.0.0.1';

    // 1. Check rate limit
    const rateCheck = checkRateLimit(ip);
    if (!rateCheck.allowed) {
      const waitMins = Math.ceil((rateCheck.remainingMs || 60000) / 60000);
      return NextResponse.json(
        { error: `Too many failed attempts. Please wait ${waitMins} minute(s) before trying again.` },
        { status: 429 }
      );
    }

    const { password } = await req.json();

    if (!password) {
      return NextResponse.json({ error: 'Password is required' }, { status: 400 });
    }

    let isAuthorized = false;

    // 2. Try Supabase Auth if private admin email is configured
    const adminEmail = process.env.SUPABASE_ADMIN_EMAIL;
    if (adminEmail) {
      try {
        const supabase = createSupabaseServerClient();
        const { data, error } = await supabase.auth.signInWithPassword({
          email: adminEmail,
          password: password.trim(),
        });

        if (!error && data?.user) {
          isAuthorized = true;
        }
      } catch (authErr) {
        console.warn('Supabase Auth attempt notice:', authErr);
      }
    }

    // 3. Fallback to ADMIN_PASSWORD verification
    if (!isAuthorized && verifyAdminPassword(password)) {
      isAuthorized = true;
    }

    if (!isAuthorized) {
      recordFailedAttempt(ip);
      return NextResponse.json(
        { error: 'Invalid admin password. Please try again.' },
        { status: 401 }
      );
    }

    // Reset failed attempts on success
    resetRateLimit(ip);

    // 4. Create secure session token and set httpOnly cookie
    const token = await createAdminToken();
    const cookieOpts = getAdminCookieOptions();

    const response = NextResponse.json({ success: true, message: 'Logged in successfully' });
    response.cookies.set(cookieOpts.name, token, cookieOpts);

    return response;
  } catch (error) {
    console.error('Admin login error:', error);
    return NextResponse.json({ error: 'Authentication failed' }, { status: 500 });
  }
}
