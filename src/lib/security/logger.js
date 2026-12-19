const SENSITIVE_PATTERN =
  /(password|secret|token|authorization|cookie|service_role|api_key)/i;

function redactObject(obj) {
  if (!obj || typeof obj !== "object") return obj;
  const out = {};
  for (const [key, val] of Object.entries(obj)) {
    if (SENSITIVE_PATTERN.test(key)) {
      out[key] = "[REDACTED]";
    } else if (typeof val === "string") {
      out[key] = val.slice(0, 300);
    } else {
      out[key] = val;
    }
  }
  return out;
}

/**
 * Structured server-side error logging with secret redaction.
 * Ensures production failures are visible in Vercel/Node logs without
 * leaking credentials or raw internals to clients.
 */
export function logServerError(context, error, metadata = {}) {
  const payload = {
    level: "error",
    timestamp: new Date().toISOString(),
    context,
    message:
      error instanceof Error
        ? error.message
        : typeof error === "object" && error?.message
          ? String(error.message)
          : String(error || "Unknown error"),
    code:
      typeof error === "object" && error?.code ? String(error.code) : undefined,
    metadata: redactObject(metadata),
  };

  console.error(JSON.stringify(payload));
}
