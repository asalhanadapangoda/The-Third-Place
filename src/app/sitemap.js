import { getEvents } from "@/lib/utils/data";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { SITE_URL } from "@/lib/seo/schema";

// Public pages: [path, changeFrequency, priority]
const STATIC_ROUTES = [
  ["", "weekly", 1.0],
  ["/menu", "weekly", 0.9],
  ["/events", "weekly", 0.9],
  ["/contact", "monthly", 0.8],
  ["/space", "monthly", 0.8],
  ["/story", "monthly", 0.7],
  ["/gallery", "weekly", 0.6],
];

export default async function sitemap() {
  const now = new Date();

  const staticEntries = STATIC_ROUTES.map(([path, changeFrequency, priority]) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));

  // Only list event pages that come from the real database (never sample/fallback data),
  // and skip drafts and cancelled events.
  let eventEntries = [];
  if (isSupabaseConfigured()) {
    const events = await getEvents();
    eventEntries = events
      .filter((e) => e.slug && e.is_published && e.status !== "draft" && e.status !== "cancelled")
      .map((e) => ({
        url: `${SITE_URL}/events/${e.slug}`,
        lastModified: new Date(e.updated_at || e.event_date || now),
        changeFrequency: ["past", "completed"].includes(e.status) ? "yearly" : "weekly",
        priority: ["past", "completed"].includes(e.status) ? 0.4 : 0.7,
      }));
  }

  return [...staticEntries, ...eventEntries];
}
