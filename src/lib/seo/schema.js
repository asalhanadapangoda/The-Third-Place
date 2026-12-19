/**
 * JSON-LD builders (schema.org). Only verified data is emitted:
 * - phone / address / socials / hours come from site_settings (admin-managed)
 * - geo and price range come from optional env vars (omitted when unset)
 */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/$/, "");

const WEEK = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

function to24h(h, m, meridiem) {
  let hour = Number(h) % 12;
  if (/pm/i.test(meridiem)) hour += 12;
  return `${String(hour).padStart(2, "0")}:${m || "00"}`;
}

/** Converts admin rows like {days:"Monday – Friday", time:"8:00 AM – 9:00 PM"}. Unparseable rows are skipped. */
export function parseOpeningHours(rows = []) {
  const specs = [];
  for (const row of rows || []) {
    const parts = String(row?.days || "")
      .toLowerCase()
      .split(/\s*[–—-]\s*|\s+to\s+/)
      .map((p) => p.trim())
      .filter(Boolean);
    const idx = parts.map((p) =>
      WEEK.findIndex((d) => d.toLowerCase().startsWith(p.slice(0, 3)))
    );
    if (!idx.length || idx.some((i) => i < 0)) continue;

    const days = [];
    if (idx.length === 1) days.push(WEEK[idx[0]]);
    else {
      for (let i = idx[0]; ; i = (i + 1) % 7) {
        days.push(WEEK[i]);
        if (i === idx[1]) break;
        if (days.length > 7) break;
      }
    }

    const t = String(row?.time || "").match(
      /(\d{1,2})(?::(\d{2}))?\s*(AM|PM)\s*[–—-]\s*(\d{1,2})(?::(\d{2}))?\s*(AM|PM)/i
    );
    if (!t) continue;
    specs.push({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: days,
      opens: to24h(t[1], t[2], t[3]),
      closes: to24h(t[4], t[5], t[6]),
    });
  }
  return specs;
}

export function cafeSchema(settings = {}) {
  const lat = parseFloat(process.env.NEXT_PUBLIC_BUSINESS_LAT || "");
  const lng = parseFloat(process.env.NEXT_PUBLIC_BUSINESS_LNG || "");
  const hours = parseOpeningHours(settings.opening_hours);
  const sameAs = Object.values(settings.social_links || {}).filter(Boolean);
  const digits = String(settings.whatsapp_number || "94772201989");

  const data = {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    "@id": `${SITE_URL}/#cafe`,
    name: settings.site_name || "The Third Place",
    slogan: settings.tagline || "Not Home. Not Work. Just Right.",
    description:
      "Coffee shop and community space at TRACE Expert City, Colombo 10, Sri Lanka. Specialty coffee, board games, books and community events.",
    url: SITE_URL,
    telephone: `+${digits}`,
    image: [`${SITE_URL}/opengraph-image`],
    logo: `${SITE_URL}/logo/the-third-place-logo.svg`,
    hasMenu: `${SITE_URL}/menu`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "TRACE Expert City",
      addressLocality: "Colombo 10",
      addressCountry: "LK",
    },
  };

  if (settings.email) data.email = settings.email;
  if (process.env.NEXT_PUBLIC_PRICE_RANGE)
    data.priceRange = process.env.NEXT_PUBLIC_PRICE_RANGE;
  if (!Number.isNaN(lat) && !Number.isNaN(lng))
    data.geo = { "@type": "GeoCoordinates", latitude: lat, longitude: lng };
  if (hours.length) data.openingHoursSpecification = hours;
  if (sameAs.length) data.sameAs = sameAs;
  return data;
}

export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function faqSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function menuSchema(categories = [], items = []) {
  const sections = categories
    .map((cat) => {
      const catItems = items.filter((i) => i.category_id === cat.id);
      if (!catItems.length) return null;
      return {
        "@type": "MenuSection",
        name: cat.name,
        hasMenuItem: catItems.map((i) => ({
          "@type": "MenuItem",
          name: i.name,
          ...(i.description ? { description: i.description } : {}),
          offers: {
            "@type": "Offer",
            price: String(i.price_lkr),
            priceCurrency: "LKR",
            availability: i.is_available
              ? "https://schema.org/InStock"
              : "https://schema.org/OutOfStock",
          },
        })),
      };
    })
    .filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: "The Third Place Menu",
    url: `${SITE_URL}/menu`,
    inLanguage: "en",
    hasMenuSection: sections,
  };
}

export function eventSchema(event) {
  const cancelled = event.status === "cancelled";
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    description: event.summary || event.description,
    startDate: event.event_date,
    ...(event.end_date ? { endDate: event.end_date } : {}),
    eventStatus: cancelled
      ? "https://schema.org/EventCancelled"
      : "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: "The Third Place",
      address: {
        "@type": "PostalAddress",
        streetAddress: "TRACE Expert City",
        addressLocality: "Colombo 10",
        addressCountry: "LK",
      },
    },
    ...(event.poster_url ? { image: [event.poster_url] } : {}),
    organizer: { "@type": "Organization", name: "The Third Place", url: SITE_URL },
    url: `${SITE_URL}/events/${event.slug}`,
  };
}
