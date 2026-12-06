/**
 * Lightweight sliding-window rate limiter & request-origin guard for API routes
 * and Server Actions.
 * For multi-region/high-scale Vercel deployments, back `checkRateLimit` with
 * Upstash Redis or Vercel KV.
 */
const store = new Map();
const MAX_ENTRIES = 5000;

function cleanupExpired(now) {
  if (store.size < MAX_ENTRIES) return;
  for (const [key, entry] of store.entries()) {
    if (entry.resetAt <= now) {
      store.delete(key);
    }
  }
}

export function checkRateLimit(key, { limit = 10, windowMs = 60_000 } = {}) {
  const now = Date.now();
  cleanupExpired(now);

  const existing = store.get(key);
  if (!existing || existing.resetAt <= now) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: limit - 1, retryAfterSeconds: 0 };
  }

  if (existing.count >= limit) {
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((existing.resetAt - now) / 1000)
    );
    return { allowed: false, remaining: 0, retryAfterSeconds };
  }

  existing.count += 1;
  return {
    allowed: true,
    remaining: Math.max(0, limit - existing.count),
    retryAfterSeconds: 0,
  };
}

/**
 * Extracts client IP preferring trusted platform headers on Vercel
 * before falling back to x-forwarded-for.
 */
export async function getClientIp() {
  try {
    const { headers } = await import("next/headers");
    const h = await headers();
    const vercelForwarded = h.get("x-vercel-forwarded-for");
    if (vercelForwarded) return vercelForwarded.split(",")[0].trim();

    const realIp = h.get("x-real-ip");
    if (realIp) return realIp.trim();

    const forwarded = h.get("x-forwarded-for");
    if (forwarded) return forwarded.split(",")[0].trim();

    return "unknown";
  } catch {
    return "unknown";
  }
}

/**
 * Strict same-origin CSRF check for mutating API routes (POST / DELETE).
 * Fails closed if both Origin and Referer headers are missing or mismatched.
 */
export async function verifySameOrigin() {
  try {
    const { headers } = await import("next/headers");
    const h = await headers();
    const host = h.get("x-forwarded-host") || h.get("host");
    if (!host) return false;

    const origin = h.get("origin");
    if (origin) {
      return new URL(origin).host === host;
    }

    const referer = h.get("referer");
    if (referer) {
      return new URL(referer).host === host;
    }

    return false;
  } catch {
    return false;
  }
}
