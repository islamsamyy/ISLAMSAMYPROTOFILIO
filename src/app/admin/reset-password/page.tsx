'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { KeyRound, CheckCircle2, ArrowLeft } from 'lucide-react';
import { supabase } from '@/lib/supabase/client';

export default function AdminResetPasswordPage() {
  const router = useRouter();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    const initRecovery = async () => {
      try {
        // Handle PKCE ?code=... flow if present
        const params = new URLSearchParams(window.location.search);
        const code = params.get('code');
        if (code) {
          await supabase.auth.exchangeCodeForSession(code);
        }
      } catch (err: any) {
        setErrorMsg(err?.message || 'Could not verify reset link. Request a new one from /admin/login.');
      } finally {
        setReady(true);
      }
    };
    initRecovery();
  }, []);

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (newPassword.length < 6) {
      setErrorMsg('Password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) {
        setErrorMsg(error.message || 'Failed to update password. Make sure you opened the reset link or are signed in.');
      } else {
        setSuccessMsg('Password updated successfully! Redirecting to Admin Command Center...');
        setNewPassword('');
        setConfirmPassword('');
        setTimeout(() => router.push('/admin'), 1500);
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Unexpected error updating password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-surface flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[560px] h-[560px] bg-primary-container/15 rounded-full blur-[140px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 w-full max-w-md p-8 sm:p-10 rounded-3xl bg-surface-container-low/95 backdrop-blur-xl border border-primary/30 shadow-[0_20px_60px_rgba(0,0,0,0.45)] flex flex-col gap-6"
      >
        <div className="flex flex-col items-center text-center gap-2">
          <div className="w-14 h-14 rounded-2xl bg-primary/15 border border-primary/35 flex items-center justify-center text-primary">
            <KeyRound className="w-7 h-7" />
          </div>
          <h1 className="font-display-xl text-2xl font-bold text-on-surface">
            Set New Admin Password
          </h1>
          <p className="text-xs text-on-surface-variant max-w-xs">
            Enter your new password for <span className="text-primary font-semibold">islamsamydev@gmail.com</span>.
          </p>
        </div>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-error-container/25 border border-error/40 text-error text-xs font-medium">
            {errorMsg}
          </div>
        )}

        {successMsg && (
          <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-emerald-500 dark:text-emerald-400 text-xs font-medium flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleUpdatePassword} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-on-surface">New Password</label>
            <input
              type="password"
              required
              minLength={6}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter new password (min 6 chars)"
              className="w-full px-4 py-3 rounded-xl bg-surface-container-lowest border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-on-surface">Confirm New Password</label>
            <input
              type="password"
              required
              minLength={6}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter new password"
              className="w-full px-4 py-3 rounded-xl bg-surface-container-lowest border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <button
            type="submit"
            disabled={loading || !ready}
            className="w-full py-3 px-4 rounded-xl bg-primary text-on-primary font-nexa font-bold text-xs uppercase tracking-wider shadow-md hover:opacity-95 disabled:opacity-50 transition-all"
          >
            {loading ? 'Updating Password...' : 'Save New Password'}
          </button>
        </form>

        <div className="flex items-center justify-between pt-3 border-t border-outline-variant/20 text-xs">
          <Link
            href="/admin/login"
            className="inline-flex items-center gap-1.5 text-on-surface-variant hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Login</span>
          </Link>
          <Link
            href="/admin"
            className="text-secondary hover:underline font-medium"
          >
            Go to Admin &rarr;
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
