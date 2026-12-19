import { logServerError } from "@/lib/security/logger";

/**
 * Distributed-ready sliding-window rate limiter & request-origin guard.
 * Automatically uses Upstash Redis REST API when UPSTASH_REDIS_REST_URL and
 * UPSTASH_REDIS_REST_TOKEN are configured, falling back to an in-memory store
 * for local development.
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

function checkMemoryRateLimit(key, { limit = 10, windowMs = 60_000 } = {}) {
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

async function checkUpstashRateLimit(key, { limit = 10, windowMs = 60_000 } = {}) {
  const restUrl = process.env.UPSTASH_REDIS_REST_URL?.replace(/\/+$/, "");
  const restToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!restUrl || !restToken) return null;

  try {
    const windowSeconds = Math.max(1, Math.ceil(windowMs / 1000));
    const redisKey = `ttp:rl:${key}`;
    const res = await fetch(`${restUrl}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${restToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", redisKey],
        ["EXPIRE", redisKey, windowSeconds, "NX"],
        ["TTL", redisKey],
      ]),
      cache: "no-store",
    });

    if (!res.ok) return null;
    const data = await res.json();
    const count = Number(data?.[0]?.result ?? 1);
    const ttl = Number(data?.[2]?.result ?? windowSeconds);

    if (count > limit) {
      return {
        allowed: false,
        remaining: 0,
        retryAfterSeconds: Math.max(1, ttl > 0 ? ttl : windowSeconds),
      };
    }

    return {
      allowed: true,
      remaining: Math.max(0, limit - count),
      retryAfterSeconds: 0,
    };
  } catch (err) {
    logServerError("rateLimit.upstash", err);
    return null;
  }
}

export async function checkRateLimit(key, options = {}) {
  const distributed = await checkUpstashRateLimit(key, options);
  if (distributed) return distributed;
  return checkMemoryRateLimit(key, options);
}

/**
 * Extracts client IP safely without trusting spoofable X-Forwarded-For headers
 * unless running on Vercel or behind an explicitly trusted reverse proxy
 * (TRUST_PROXY=1).
 */
export async function getClientIp() {
  try {
    const { headers } = await import("next/headers");
    const h = await headers();

    // On Vercel, x-vercel-forwarded-for is overwritten at the edge and cannot be spoofed
    if (process.env.VERCEL === "1") {
      const vercelForwarded = h.get("x-vercel-forwarded-for");
      if (vercelForwarded) return vercelForwarded.split(",")[0].trim();

      const realIp = h.get("x-real-ip");
      if (realIp) return realIp.trim();
    }

    // Off-Vercel: only trust proxy headers when explicitly configured
    if (process.env.TRUST_PROXY === "1") {
      const cfIp = h.get("cf-connecting-ip");
      if (cfIp) return cfIp.trim();

      const realIp = h.get("x-real-ip");
      if (realIp) return realIp.trim();

      const forwarded = h.get("x-forwarded-for");
      if (forwarded) {
        const hops = forwarded
          .split(",")
          .map((ip) => ip.trim())
          .filter(Boolean);
        // Rightmost hop is appended by the nearest trusted proxy
        if (hops.length > 0) return hops[hops.length - 1];
      }
    }

    return process.env.NODE_ENV !== "production" ? "127.0.0.1" : "untrusted-proxy";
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
