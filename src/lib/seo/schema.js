/**
 * Unified Schema.org JSON-LD builders with consistent `@id` entity linking.
 * Only verified, visible website data is emitted (no fake reviews, ratings, or claims).
 */

const DEFAULT_PRODUCTION_URL = "https://www.itsyourthirdplace.org.lk";

function resolveSiteUrl() {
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
  return DEFAULT_PRODUCTION_URL;
}

export const SITE_URL = resolveSiteUrl();

export const CAFE_ID = `${SITE_URL}/#cafe`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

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

/** Converts admin rows like {days:"Monday – Friday", time:"8:30 AM – 7:30 PM"}. Unparseable rows are skipped. */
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

export function postalAddressSchema() {
  return {
    "@type": "PostalAddress",
    streetAddress: "Bay X, TRACE Expert City",
    addressLocality: "Colombo 10",
    addressRegion: "Western Province",
    postalCode: "01000",
    addressCountry: "LK",
  };
}

export function cafeSchema(settings = {}) {
  const lat = parseFloat(process.env.NEXT_PUBLIC_BUSINESS_LAT || "");
  const lng = parseFloat(process.env.NEXT_PUBLIC_BUSINESS_LNG || "");
  const hours = parseOpeningHours(settings.opening_hours);
  const sameAs = Object.values(settings.social_links || {}).filter(Boolean);
  const digits = String(settings.whatsapp_number || "94772201989");

  const data = {
    "@type": "CafeOrCoffeeShop",
    "@id": CAFE_ID,
    name: settings.site_name || "The Third Place",
    slogan: settings.tagline || "Not Home. Not Work. Just Right.",
    description:
      "Specialty coffee shop and community space at Bay X, TRACE Expert City, Colombo 10, Sri Lanka—offering espresso, Ceylon tea, a podcast recording studio, coworking corners, meeting and events spaces, books, and board games.",
    url: SITE_URL,
    telephone: `+${digits}`,
    image: [`${SITE_URL}/opengraph-image`],
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/logo/the-third-place-logo.png`,
    },
    hasMenu: `${SITE_URL}/menu`,
    servesCuisine: ["Specialty Coffee", "Ceylon Tea", "Café Bakery"],
    address: postalAddressSchema(),
    areaServed: {
      "@type": "City",
      name: "Colombo",
    },
    knowsAbout: [
      "Specialty Coffee",
      "Ceylon Tea",
      "Community Third Place",
      "Coworking Space",
      "Podcast Recording Studio",
      "Board Games",
      "Community Events",
    ],
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Espresso Bar", value: true },
      { "@type": "LocationFeatureSpecification", name: "Podcast Recording Space", value: true },
      { "@type": "LocationFeatureSpecification", name: "Coworking Corner", value: true },
      { "@type": "LocationFeatureSpecification", name: "Meeting Space", value: true },
      { "@type": "LocationFeatureSpecification", name: "Events Space", value: true },
      { "@type": "LocationFeatureSpecification", name: "Mini Library", value: true },
      { "@type": "LocationFeatureSpecification", name: "Chess & Board Games Corner", value: true },
      { "@type": "LocationFeatureSpecification", name: "Music Corner", value: true },
    ],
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

export function websiteSchema(settings = {}) {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: settings.site_name || "The Third Place",
    description:
      settings.seo_description ||
      "Specialty coffee shop and community space at TRACE Expert City, Colombo 10, Sri Lanka.",
    inLanguage: "en",
    publisher: { "@id": CAFE_ID },
  };
}

/** Root @graph connecting CafeOrCoffeeShop and WebSite cleanly without duplicate contexts. */
export function siteGraphSchema(settings = {}) {
  return {
    "@context": "https://schema.org",
    "@graph": [cafeSchema(settings), websiteSchema(settings)],
  };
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

export function aboutPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${SITE_URL}/story#webpage`,
    url: `${SITE_URL}/story`,
    name: "Our Story — The Philosophy of a Third Place",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": CAFE_ID },
  };
}

export function contactPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${SITE_URL}/contact#webpage`,
    url: `${SITE_URL}/contact`,
    name: "Contact & Directions — The Third Place, TRACE Expert City",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": CAFE_ID },
  };
}

export function spaceServicesSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/space#webpage`,
    url: `${SITE_URL}/space`,
    name: "Our Space — Podcast Studio, Coworking & Community Corners",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": CAFE_ID },
    mainEntity: {
      "@type": "OfferCatalog",
      name: "Spaces & Studio Bookings at The Third Place",
      itemListElement: [
        {
          "@type": "Service",
          name: "Podcast Space — Space Only",
          serviceType: "Podcast Recording Studio Rental",
          description:
            "Ready-to-record podcast studio access at TRACE Expert City, Colombo 10. Bring your own recording gear.",
          provider: { "@id": CAFE_ID },
          areaServed: { "@type": "City", name: "Colombo" },
          offers: {
            "@type": "Offer",
            price: "3000",
            priceCurrency: "LKR",
            unitText: "hour",
            availability: "https://schema.org/InStock",
          },
        },
        {
          "@type": "Service",
          name: "Podcast Space — Full Production Setup",
          serviceType: "Podcast Recording & Editing Package",
          description:
            "Complete podcast studio package including equipment and clip-on microphone setup (LKR 15,000) plus audio/video editing (LKR 10,000).",
          provider: { "@id": CAFE_ID },
          areaServed: { "@type": "City", name: "Colombo" },
          offers: {
            "@type": "Offer",
            price: "25000",
            priceCurrency: "LKR",
            availability: "https://schema.org/InStock",
          },
        },
        {
          "@type": "Service",
          name: "Meeting Space & Events Space",
          serviceType: "Meeting & Community Event Venue",
          description:
            "Dedicated meeting and flexible event spaces for workshops, panel talks, team brainstorms, and community meetups at TRACE Expert City.",
          provider: { "@id": CAFE_ID },
          areaServed: { "@type": "City", name: "Colombo" },
        },
      ],
    },
  };
}

export function imageGallerySchema(images = []) {
  const valid = (images || []).filter((img) => img?.image_url).slice(0, 20);
  if (!valid.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    "@id": `${SITE_URL}/gallery#gallery`,
    url: `${SITE_URL}/gallery`,
    name: "The Third Place Photo Gallery — TRACE Expert City, Colombo 10",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": CAFE_ID },
    image: valid.map((img) => ({
      "@type": "ImageObject",
      contentUrl: img.image_url.startsWith("http")
        ? img.image_url
        : `${SITE_URL}${img.image_url}`,
      name: img.title,
      description: img.alt_text || img.title,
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
    "@id": `${SITE_URL}/menu#menu`,
    name: "The Third Place Menu",
    url: `${SITE_URL}/menu`,
    inLanguage: "en",
    mainEntityOfPage: `${SITE_URL}/menu`,
    hasMenuSection: sections,
  };
}

export function eventListSchema(events = []) {
  const valid = (events || []).filter((e) => e?.slug && e?.title).slice(0, 20);
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/events#webpage`,
    url: `${SITE_URL}/events`,
    name: "Community Events at The Third Place, Colombo 10",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": CAFE_ID },
    ...(valid.length
      ? {
          mainEntity: {
            "@type": "ItemList",
            itemListElement: valid.map((evt, index) => ({
              "@type": "ListItem",
              position: index + 1,
              url: `${SITE_URL}/events/${evt.slug}`,
              name: evt.title,
            })),
          },
        }
      : {}),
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
      address: postalAddressSchema(),
    },
    ...(event.poster_url ? { image: [event.poster_url] } : {}),
    organizer: { "@id": CAFE_ID },
    url: `${SITE_URL}/events/${event.slug}`,
  };
}
