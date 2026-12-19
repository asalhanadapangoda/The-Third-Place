"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, KeyRound, Loader2 } from "lucide-react";
import BrandLogo from "@/components/ui/BrandLogo";
import Button from "@/components/ui/Button";
import { updateAdminPassword } from "@/actions/auth";

export default function ResetPasswordForm({ hasRecoverySession = false }) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSubmitting(true);
    const res = await updateAdminPassword({
      currentPassword,
      password,
      confirmPassword,
    });
    setSubmitting(false);
    if (res?.error) {
      setError(res.error);
    } else if (res?.message) {
      setSuccess(res.message);
      setCurrentPassword("");
      setPassword("");
      setConfirmPassword("");
    }
  }

  return (
    <div className="min-h-screen bg-cream bg-warm-grain flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md rounded-3xl bg-surface border border-brown/12 p-6 sm:p-10 shadow-[var(--shadow-elevated)] space-y-7">
        <div className="flex flex-col items-center text-center space-y-3">
          <BrandLogo />
          <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-primary">
            <KeyRound className="h-3 w-3" />
            Password Security
          </div>
          <h1 className="font-display text-3xl font-semibold text-brown">
            Set a New Password
          </h1>
          <p className="font-sans text-xs text-brown/70">
            Use at least 10 characters including a letter and a number.
          </p>
        </div>

        {error && (
          <div className="flex items-start gap-2.5 rounded-xl border border-terracotta/40 bg-terracotta/10 p-3.5 text-xs text-brown">
            <AlertCircle className="h-4 w-4 text-terracotta shrink-0 mt-0.5" />
            <p>{error}</p>
          </div>
        )}

        {success && (
          <div className="flex items-start gap-2.5 rounded-xl border border-primary/30 bg-primary/10 p-3.5 text-xs text-primary">
            <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
            <p>{success}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!hasRecoverySession && (
            <div>
              <label
                htmlFor="current-password"
                className="block font-sans text-xs font-medium uppercase tracking-[0.14em] text-brown/80 mb-1.5"
              >
                Current Password
              </label>
              <input
                id="current-password"
                type="password"
                required
                autoComplete="current-password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter your current password"
                className="w-full rounded-xl border border-brown/20 bg-cream px-4 py-3 font-sans text-base sm:text-sm text-brown focus:border-primary focus:outline-none"
              />
            </div>
          )}

          <div>
            <label
              htmlFor="new-password"
              className="block font-sans text-xs font-medium uppercase tracking-[0.14em] text-brown/80 mb-1.5"
            >
              New Password
            </label>
            <input
              id="new-password"
              type="password"
              required
              minLength={10}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 10 characters"
              className="w-full rounded-xl border border-brown/20 bg-cream px-4 py-3 font-sans text-base sm:text-sm text-brown focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="confirm-password"
              className="block font-sans text-xs font-medium uppercase tracking-[0.14em] text-brown/80 mb-1.5"
            >
              Confirm New Password
            </label>
            <input
              id="confirm-password"
              type="password"
              required
              minLength={10}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter your new password"
              className="w-full rounded-xl border border-brown/20 bg-cream px-4 py-3 font-sans text-base sm:text-sm text-brown focus:border-primary focus:outline-none"
            />
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={submitting}
            className="w-full mt-2"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
            {submitting ? "Updating..." : "Update Password"}
          </Button>
        </form>

        <div className="pt-4 border-t border-brown/12 text-center">
          <Link
            href="/admin/login"
            className="font-sans text-xs font-medium text-primary hover:underline"
          >
            ← Back to Administrator Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
