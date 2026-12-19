/**
 * Role-Based Access Control (RBAC) & Input Safety Utilities
 */

export const ROLES = {
  ADMIN: "admin",
  EDITOR: "editor",
  STAFF: "staff",
  PUBLIC: "public",
};

export const PERMISSIONS = {
  MANAGE_MENU: "manage:menu",
  MANAGE_EVENTS: "manage:events",
  MANAGE_GALLERY: "manage:gallery",
  MANAGE_CONTENT: "manage:content",
  MANAGE_ENQUIRIES: "manage:enquiries",
  MANAGE_SETTINGS: "manage:settings",
  MANAGE_UPLOADS: "manage:uploads",
  VIEW_AUDIT_LOGS: "view:audit_logs",
  MANAGE_ROLES: "manage:roles",
};

const ROLE_PERMISSION_MAP = {
  [ROLES.ADMIN]: new Set(Object.values(PERMISSIONS)),
  [ROLES.EDITOR]: new Set([
    PERMISSIONS.MANAGE_MENU,
    PERMISSIONS.MANAGE_EVENTS,
    PERMISSIONS.MANAGE_GALLERY,
    PERMISSIONS.MANAGE_CONTENT,
    PERMISSIONS.MANAGE_ENQUIRIES,
    PERMISSIONS.MANAGE_UPLOADS,
  ]),
  [ROLES.STAFF]: new Set([]),
  [ROLES.PUBLIC]: new Set([]),
};

export function hasPermission(role, permission) {
  const perms = ROLE_PERMISSION_MAP[role];
  if (!perms) return false;
  return perms.has(permission);
}

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function isValidUuid(value) {
  return typeof value === "string" && UUID_REGEX.test(value);
}

const ALLOWED_ADMIN_PATHS = [
  "/admin/dashboard",
  "/admin/events",
  "/admin/featured",
  "/admin/messages",
  "/admin/reset-password",
  "/admin/login",
];

/**
 * Prevents open-redirect vulnerabilities (including control-char / %09 / backslash
 * bypasses) by normalizing and restricting redirects strictly to known internal
 * admin paths.
 */
export function sanitizeRedirectPath(input, fallback = "/admin/dashboard") {
  if (typeof input !== "string" || input.length === 0 || input.length > 200) {
    return fallback;
  }

  // Reject raw or percent-encoded control chars, whitespace, backslashes, or double slashes
  if (
    /[\u0000-\u001f\u007f\s\\@]/.test(input) ||
    /%(?:0[0-9a-f]|1[0-9a-f]|7f|2f|5c)/i.test(input) ||
    !input.startsWith("/") ||
    input.startsWith("//") ||
    input.includes("://")
  ) {
    return fallback;
  }

  try {
    const parsed = new URL(input, "https://internal.thethirdplace.local");
    if (parsed.origin !== "https://internal.thethirdplace.local") {
      return fallback;
    }

    const cleanPath = parsed.pathname.replace(/\/+$/, "") || "/";
    const isAllowed = ALLOWED_ADMIN_PATHS.some(
      (allowed) => cleanPath === allowed || cleanPath.startsWith(`${allowed}/`)
    );
    if (!isAllowed) {
      return fallback;
    }

    return `${cleanPath}${parsed.search}`;
  } catch {
    return fallback;
  }
}
