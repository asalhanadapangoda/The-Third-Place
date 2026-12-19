import { SITE_URL } from "@/lib/seo/schema";

const DISALLOWED_PATHS = ["/admin", "/api", "/auth"];

/**
 * Robots policy:
 * - Allows all major search engines and AI search/discovery crawlers on public pages.
 * - Strictly disallows /admin, /api, and /auth across all user agents.
 */
export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: DISALLOWED_PATHS,
      },
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "Applebot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "PerplexityBot",
          "Claude-SearchBot",
        ],
        allow: "/",
        disallow: DISALLOWED_PATHS,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
