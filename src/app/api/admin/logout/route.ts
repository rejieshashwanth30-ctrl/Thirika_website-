import { NextResponse } from 'next/server';
import { getAdminCookieOptions } from '@/lib/auth';
import { createClient as createSupabaseServerClient } from '@/utils/supabase/server';

export async function POST() {
  // Sign out from Supabase if session active
  try {
    const supabase = createSupabaseServerClient();
    await supabase.auth.signOut();
  } catch (err) {
    // Non-critical if Supabase Auth is not active
  }

  const cookieOpts = getAdminCookieOptions();
  const response = NextResponse.json({ success: true, message: 'Logged out successfully' });
  response.cookies.set(cookieOpts.name, '', {
    ...cookieOpts,
    maxAge: 0,
  });
  return response;
}
