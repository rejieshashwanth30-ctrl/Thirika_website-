import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { createClient as createSupabaseServerClient } from '@/utils/supabase/server';

const COOKIE_NAME = 'thirika_admin_token';
const JWT_SECRET = new TextEncoder().encode(
  process.env.ADMIN_JWT_SECRET || 'thirika-aura-super-secure-admin-secret-2026-key'
);

// In-memory rate limiting to protect against brute-force attacks
const loginAttempts = new Map<string, { count: number; lastAttempt: number }>();
const MAX_ATTEMPTS = 5;
const LOCKOUT_MS = 15 * 60 * 1000; // 15 minutes lockout

export function checkRateLimit(ip: string): { allowed: boolean; remainingMs?: number } {
  const now = Date.now();
  const record = loginAttempts.get(ip);
  if (!record) return { allowed: true };

  if (record.count >= MAX_ATTEMPTS) {
    const elapsed = now - record.lastAttempt;
    if (elapsed < LOCKOUT_MS) {
      return { allowed: false, remainingMs: LOCKOUT_MS - elapsed };
    } else {
      // Lockout expired, reset
      loginAttempts.delete(ip);
      return { allowed: true };
    }
  }
  return { allowed: true };
}

export function recordFailedAttempt(ip: string) {
  const now = Date.now();
  const record = loginAttempts.get(ip) || { count: 0, lastAttempt: now };
  record.count += 1;
  record.lastAttempt = now;
  loginAttempts.set(ip, record);
}

export function resetRateLimit(ip: string) {
  loginAttempts.delete(ip);
}

/**
 * Verify admin password securely
 * Default password for setup is 'Thirika@2026' if ADMIN_PASSWORD is not set
 */
export function verifyAdminPassword(passwordAttempt: string): boolean {
  const validPassword = process.env.ADMIN_PASSWORD || 'Thirika@2026';
  if (!passwordAttempt || typeof passwordAttempt !== 'string') return false;
  return passwordAttempt.trim() === validPassword.trim();
}

/**
 * Create and sign secure admin JWT
 */
export async function createAdminToken(): Promise<string> {
  return await new SignJWT({ role: 'admin' })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(JWT_SECRET);
}

/**
 * Verify Admin Session
 * Checks either:
 * 1. Supabase Auth authenticated session (via @supabase/ssr cookies)
 * 2. Secure signed admin JWT session cookie
 */
export async function verifyAdminSession(): Promise<boolean> {
  // 1. Try Supabase Auth user session first
  try {
    const supabase = createSupabaseServerClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      return true;
    }
  } catch {
    // Continue to JWT verification if Supabase Auth is not configured or throws
  }

  // 2. Check signed JWT cookie session
  try {
    const cookieStore = cookies();
    const token = cookieStore.get(COOKIE_NAME)?.value;
    if (!token) return false;

    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload.role === 'admin';
  } catch {
    return false;
  }
}

/**
 * Get cookie options
 */
export function getAdminCookieOptions() {
  const isProd = process.env.NODE_ENV === 'production';
  return {
    name: COOKIE_NAME,
    httpOnly: true,
    secure: isProd,
    sameSite: 'lax' as const,
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // 7 days
  };
}
