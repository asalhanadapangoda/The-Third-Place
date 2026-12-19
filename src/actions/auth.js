"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { loginSchema, resetPasswordSchema } from "@/lib/utils/validation";
import { checkRateLimit, getClientIp } from "@/lib/security/rateLimit";
import { logAuditEvent } from "@/lib/security/audit";
import { logServerError } from "@/lib/security/logger";
import { sanitizeRedirectPath } from "@/lib/security/permissions";

const RECOVERY_COOKIE_NAME = "ttp_pw_recovery";

function resolveTrustedSiteUrl() {
  const configured = (process.env.NEXT_PUBLIC_SITE_URL || "").trim();
  const isLocalhost = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i.test(
    configured
  );
  if (configured && !(process.env.NODE_ENV === "production" && isLocalhost)) {
    return configured.replace(/\/+$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL.replace(/\/+$/, "")}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL.replace(/\/+$/, "")}`;
  }
  if (process.env.NODE_ENV !== "production") {
    return "http://localhost:3000";
  }
  return "https://www.itsyourthirdplace.org.lk";
}

export async function loginAdmin(formData) {
  if (!isSupabaseConfigured()) {
    return {
      error: "Authentication service is not configured yet.",
    };
  }

  const parsed = loginSchema.safeParse({
    email: formData.email,
    password: formData.password,
  });

  if (!parsed.success) {
    return { error: "Invalid email or password." };
  }

  const ip = await getClientIp();

  // 1. Per-IP ceiling to block password-spraying across multiple email addresses
  const ipRate = await checkRateLimit(`login_ip:${ip}`, {
    limit: 15,
    windowMs: 15 * 60_000,
  });

  // 2. Tighter per-IP + email limit to block targeted credential brute-force
  const accountRate = await checkRateLimit(
    `login:${ip}:${parsed.data.email.toLowerCase()}`,
    { limit: 5, windowMs: 15 * 60_000 }
  );

  if (!ipRate.allowed || !accountRate.allowed) {
    const retryAfter = Math.max(
      ipRate.retryAfterSeconds,
      accountRate.retryAfterSeconds
    );
    await logAuditEvent({
      action: "auth.login_rate_limited",
      resourceType: "auth",
      metadata: { ip },
    });
    return {
      error: `Too many login attempts. Please try again in ${Math.max(
        1,
        Math.ceil(retryAfter / 60)
      )} minute(s).`,
    };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error || !data.user) {
    await logAuditEvent({
      action: "auth.login_failed",
      resourceType: "auth",
      metadata: { ip },
    });
    return { error: "Invalid email or password." };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", data.user.id)
    .single();

  if (!profile || !["admin", "editor"].includes(profile.role)) {
    await supabase.auth.signOut();
    await logAuditEvent({
      actorId: data.user.id,
      action: "auth.login_unauthorized_role",
      resourceType: "auth",
      metadata: { ip },
    });
    return { error: "Invalid email or password." };
  }

  await logAuditEvent({
    actorId: data.user.id,
    action: "auth.login_success",
    resourceType: "auth",
    metadata: { role: profile.role },
  });

  revalidatePath("/admin");
  redirect(sanitizeRedirectPath(formData.next || "/admin/dashboard"));
}

export async function requestPasswordReset(email) {
  if (!isSupabaseConfigured()) {
    return { ok: false, message: "Authentication service is not configured." };
  }

  const trimmed = String(email || "").trim();
  if (!trimmed || !trimmed.includes("@") || trimmed.length > 160) {
    return { ok: false, message: "Enter a valid email address." };
  }

  const ip = await getClientIp();
  const rate = await checkRateLimit(`reset:${ip}`, {
    limit: 3,
    windowMs: 15 * 60_000,
  });
  if (!rate.allowed) {
    return {
      ok: false,
      message: "Too many reset requests. Please try again later.",
    };
  }

  // Build redirect URL strictly from trusted environment config (never request Host header)
  const siteUrl = resolveTrustedSiteUrl();
  if (!siteUrl) {
    logServerError(
      "auth.resetPasswordForEmail.missingSiteUrl",
      new Error("NEXT_PUBLIC_SITE_URL is not configured in production.")
    );
    return {
      ok: false,
      message: "Password recovery is temporarily unavailable. Please contact support.",
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(trimmed, {
    redirectTo: `${siteUrl}/auth/callback?next=/admin/reset-password`,
  });
  if (error) {
    logServerError("auth.resetPasswordForEmail", error);
  }

  await logAuditEvent({
    action: "auth.password_reset_requested",
    resourceType: "auth",
    metadata: { ip },
  });

  // Always return a generic message to prevent account enumeration
  return {
    ok: true,
    message:
      "If an administrator account matches that email, a password recovery link has been sent.",
  };
}

export async function updateAdminPassword(formData) {
  if (!isSupabaseConfigured()) {
    return { error: "Authentication service is not configured." };
  }

  const parsed = resetPasswordSchema.safeParse(formData);
  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message || "Invalid password format.",
    };
  }

  const supabase = await createClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user || !user.email) {
    return {
      error:
        "Your recovery session has expired. Please request a new password reset link.",
    };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (!profile || !["admin", "editor"].includes(profile.role)) {
    await supabase.auth.signOut();
    return { error: "Unauthorized account." };
  }

  const cookieStore = await cookies();
  const hasRecoveryToken =
    cookieStore.get(RECOVERY_COOKIE_NAME)?.value === "1";

  // Require either a fresh recovery exchange cookie OR verification of the current password
  if (!hasRecoveryToken) {
    const currentPassword = String(parsed.data.currentPassword || "");
    if (!currentPassword) {
      return {
        error:
          "Please enter your current password (or open a fresh password recovery email link).",
      };
    }

    const { error: verifyError } = await supabase.auth.signInWithPassword({
      email: user.email,
      password: currentPassword,
    });

    if (verifyError) {
      await logAuditEvent({
        actorId: user.id,
        action: "auth.password_change_reauth_failed",
        resourceType: "auth",
      });
      return { error: "Current password is incorrect." };
    }
  }

  const { error } = await supabase.auth.updateUser({
    password: parsed.data.password,
  });

  if (error) {
    logServerError("auth.updateAdminPassword", error, { userId: user.id });
    return { error: "Could not update password. Please try again." };
  }

  // Consume single-use recovery cookie immediately
  cookieStore.delete(RECOVERY_COOKIE_NAME);

  await logAuditEvent({
    actorId: user.id,
    action: "auth.password_updated",
    resourceType: "auth",
    metadata: { viaRecovery: hasRecoveryToken },
  });

  redirect("/admin/dashboard");
}

export async function logoutAdmin() {
  const cookieStore = await cookies();
  cookieStore.delete(RECOVERY_COOKIE_NAME);

  const supabase = await createClient();
  if (supabase) {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) {
      await logAuditEvent({
        actorId: user.id,
        action: "auth.logout",
        resourceType: "auth",
      });
    }
    await supabase.auth.signOut();
  }
  redirect("/admin/login");
}
