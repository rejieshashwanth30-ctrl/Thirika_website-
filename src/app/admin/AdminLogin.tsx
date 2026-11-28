'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Lock, ArrowRight, ShieldCheck, AlertCircle } from 'lucide-react';

export default function AdminLogin() {
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) return;

    setLoading(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || 'Authentication failed');
        setLoading(false);
        return;
      }

      // Successful login -> reload page to get authenticated dashboard
      window.location.reload();
    } catch (err) {
      setErrorMsg('A network error occurred. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="bg-white rounded-2xl border border-aura-border p-8 sm:p-10 shadow-card max-w-md w-full">
        {/* Brand header */}
        <div className="text-center mb-8">
          <div className="relative w-16 h-16 rounded-full mx-auto mb-4 border border-aura-gold/40 p-0.5 bg-white shadow-subtle overflow-hidden">
            <Image
              src="/images/thirika-aura-logo.jpg"
              alt="Thirika Aura"
              width={70}
              height={70}
              className="w-full h-full object-contain"
            />
          </div>
          <h1 className="font-serif text-2xl font-bold text-aura-textPrimary">
            Owner Admin Portal
          </h1>
          <p className="text-xs text-aura-textSecondary mt-1">
            Secure management for products, ratings, and settings
          </p>
        </div>

        {errorMsg && (
          <div className="mb-6 p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-aura-textSecondary uppercase tracking-wider mb-2">
              Admin Password
            </label>
            <div className="relative">
              <input
                type="password"
                required
                autoFocus
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password..."
                className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-aura-border bg-aura-cream/40 text-aura-textPrimary focus:outline-none focus:border-aura-gold focus:bg-white"
              />
              <Lock className="w-4 h-4 text-aura-textMuted absolute left-3.5 top-3" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 bg-aura-gold hover:bg-aura-goldDark text-white font-semibold text-xs tracking-wider uppercase rounded-full transition-all shadow-subtle flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <span>{loading ? 'Verifying...' : 'Sign In to Dashboard'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-aura-borderLight text-center space-y-3">
          <p className="text-[11px] text-aura-textMuted flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-aura-gold" />
            <span>Protected by server session and brute-force lock</span>
          </p>
          <div>
            <a
              href="/"
              className="text-xs text-aura-goldDark hover:underline inline-flex items-center gap-1 font-medium"
            >
              <span>← Return to Live Website</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
