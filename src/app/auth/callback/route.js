import { NextResponse } from "next/server";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { sanitizeRedirectPath } from "@/lib/security/permissions";
import { logServerError } from "@/lib/security/logger";

export const RECOVERY_COOKIE_NAME = "ttp_pw_recovery";

function attachRecoveryCookie(redirectResponse) {
  redirectResponse.cookies.set(RECOVERY_COOKIE_NAME, "1", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 10 * 60, // 10 minutes, single-use
  });
  return redirectResponse;
}

export async function GET(request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type");
  const next = sanitizeRedirectPath(
    searchParams.get("next") || "/admin/reset-password",
    "/admin/reset-password"
  );

  if (!isSupabaseConfigured()) {
    return NextResponse.redirect(`${origin}/admin/login`);
  }

  try {
    const supabase = await createClient();
    if (code) {
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (!error) {
        return attachRecoveryCookie(NextResponse.redirect(`${origin}${next}`));
      }
      logServerError("auth.callback.exchangeCode", error);
    } else if (tokenHash && type === "recovery") {
      const { error } = await supabase.auth.verifyOtp({
        token_hash: tokenHash,
        type: "recovery",
      });
      if (!error) {
        return attachRecoveryCookie(NextResponse.redirect(`${origin}${next}`));
      }
      logServerError("auth.callback.verifyOtp", error);
    }
  } catch (err) {
    logServerError("auth.callback.unexpected", err);
  }

  return NextResponse.redirect(`${origin}/admin/login?error=recovery_invalid`);
}
