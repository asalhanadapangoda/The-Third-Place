import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

/**
 * Verified business defaults & realistic temporary photography placeholders
 * (distinct images per section; replaced automatically by Supabase + Cloudinary records).
 */
export const DEFAULT_SITE_SETTINGS = {
  site_name: "The Third Place",
  tagline: "Not Home. Not Work. Just Right.",
  phone: "077 220 1989",
  whatsapp_number: "94772201989",
  email: "",
  address: "The Third Place, Bay X, TRACE Expert City, Colombo 10",
  google_maps_embed_url:
    "https://www.google.com/maps?q=6.929687966551038,79.8621363860505&z=17&output=embed",
  opening_hours: [
    { days: "Monday", time: "8:30 AM – 7:30 PM" },
    { days: "Tuesday", time: "8:30 AM – 7:30 PM" },
    { days: "Wednesday", time: "8:30 AM – 7:30 PM" },
    { days: "Thursday", time: "8:30 AM – 7:30 PM" },
    { days: "Friday", time: "8:30 AM – 7:30 PM" },
  ],
  social_links: {},
  seo_title:
    "The Third Place — Coffee Shop & Community Space | TRACE Expert City, Colombo 10",
  seo_description:
    "Not Home. Not Work. Just Right. Specialty coffee, quiet reading nooks, board games, and community gatherings at TRACE Expert City, Colombo 10, Sri Lanka.",
};

export const FALLBACK_PAGES = {
  home: {
    slug: "home",
    title: "Not Home. Not Work. Just Right.",
    subtitle:
      "A contemporary coffee shop and community space at TRACE Expert City, Colombo 10.",
    body: "Step into your third place in the heart of Colombo—crafted for slow specialty coffee, unhurried conversations, focused work, curated books, tabletop games, and meaningful community events.",
    hero_image_url: "/images/hero-feature.jpg",
    content: {
      promoBanner: "TRACE Expert City · Maradana, Colombo 10",
    },
  },
  story: {
    slug: "story",
    title: "The Philosophy of a Third Place",
    subtitle:
      "First place: Home. Second place: Work. Third place: A welcoming room where community thrives.",
    body: "Sociologist Ray Oldenburg coined the idea of the 'third place'—an informal, welcoming sanctuary outside home and work where people gather as equals. Nestled inside TRACE Expert City in Colombo 10, The Third Place brings this philosophy to life with urban botanical calm, carefully roasted coffee, and tables built for both quiet solitude and lively connection.",
    hero_image_url: "/images/story-coffee.jpg",
    content: {},
  },
  space: {
    slug: "space",
    title: "Designed for Lingering",
    subtitle:
      "Warm timber, botanical calm, work-friendly corners, and community tables at TRACE Expert City.",
    body: "Every zone inside The Third Place is thoughtfully zoned—from sunlit work desks with power outlets to plush reading chairs and wide walnut tables built for board games, team meetups, and evening workshops.",
    hero_image_url: "/images/community-gathering.jpg",
    content: {},
  },
  community: {
    slug: "community",
    title: "Chat, Connect & Collaborate",
    subtitle: "Real conversations and creative energy in Colombo 10.",
    body: "Whether you are meeting old friends, hosting a study circle, networking with fellow builders at TRACE Expert City, or joining a weekend workshop, The Third Place is built to turn passing hellos into lasting community.",
    hero_image_url: "/images/community-gathering.jpg",
    content: {},
  },
};

export const FALLBACK_MENU_CATEGORIES = [
  { id: "cat-hot-coffee", name: "Hot Coffee", slug: "hot-coffee", display_order: 1 },
  { id: "cat-iced-coffee", name: "Iced Coffee", slug: "iced-coffee", display_order: 2 },
  { id: "cat-tea", name: "Tea", slug: "tea", display_order: 3 },
  { id: "cat-other", name: "Other Beverages", slug: "other-beverages", display_order: 4 },
  { id: "cat-food", name: "Food and Bakes", slug: "food-and-bakes", display_order: 5 },
  { id: "cat-special", name: "Special Items", slug: "special-items", display_order: 6 },
];

export const FALLBACK_MENU_ITEMS = [
  {
    id: "item-1",
    category_id: "cat-hot-coffee",
    category_name: "Hot Coffee",
    name: "Signature Flat White",
    slug: "signature-flat-white",
    description:
      "Velvety microfoam folded over a double ristretto of our medium-roast house blend with notes of dark cocoa and roasted almond.",
    price_lkr: 950,
    image_url:
      "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=80",
    tag: "House Favorite",
    is_available: true,
    is_featured: true,
  },
  {
    id: "item-2",
    category_id: "cat-hot-coffee",
    category_name: "Hot Coffee",
    name: "Single-Origin V60 Pour-Over",
    slug: "single-origin-v60",
    description:
      "Hand-poured filter brew highlighting bright floral aromatics and clean stone-fruit clarity.",
    price_lkr: 1150,
    image_url:
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=900&q=80",
    tag: "Slow Brew",
    is_available: true,
    is_featured: true,
  },
  {
    id: "item-3",
    category_id: "cat-iced-coffee",
    category_name: "Iced Coffee",
    name: "Colombo Iced Spanish Latte",
    slug: "colombo-iced-spanish-latte",
    description:
      "Chilled espresso layered with lightly sweetened condensed milk and silky cold milk over crystal ice.",
    price_lkr: 1250,
    image_url:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80",
    tag: "Bestseller",
    is_available: true,
    is_featured: true,
  },
  {
    id: "item-4",
    category_id: "cat-iced-coffee",
    category_name: "Iced Coffee",
    name: "18-Hour Cold Brew",
    slug: "18-hour-cold-brew",
    description:
      "Steeped slowly overnight for low acidity, smooth chocolate body, and a crisp refreshing finish.",
    price_lkr: 1050,
    image_url:
      "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=900&q=80",
    tag: null,
    is_available: true,
    is_featured: false,
  },
  {
    id: "item-5",
    category_id: "cat-tea",
    category_name: "Tea",
    name: "Ceylon Spiced Masala Chai",
    slug: "ceylon-spiced-masala-chai",
    description:
      "High-grown Ceylon black tea simmered with crushed green cardamom, Ceylon cinnamon, ginger, and creamy milk.",
    price_lkr: 850,
    image_url:
      "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=900&q=80",
    tag: "Local Craft",
    is_available: true,
    is_featured: true,
  },
  {
    id: "item-6",
    category_id: "cat-tea",
    category_name: "Tea",
    name: "Ceremonial Iced Matcha Latte",
    slug: "ceremonial-iced-matcha-latte",
    description:
      "First-harvest stone-ground matcha hand-whisked to order and poured over chilled milk or oat milk.",
    price_lkr: 1350,
    image_url:
      "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=900&q=80",
    tag: "House Favorite",
    is_available: true,
    is_featured: false,
  },
  {
    id: "item-7",
    category_id: "cat-other",
    category_name: "Other Beverages",
    name: "Hibiscus & Lime Botanical Spritz",
    slug: "hibiscus-lime-spritz",
    description:
      "Chilled organic hibiscus infusion topped with fresh local lime, mint leaf, and sparkling soda.",
    price_lkr: 900,
    image_url:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80",
    tag: "Caffeine-Free",
    is_available: true,
    is_featured: false,
  },
  {
    id: "item-8",
    category_id: "cat-food",
    category_name: "Food and Bakes",
    name: "Warm Butter Croissant",
    slug: "warm-butter-croissant",
    description:
      "Flaky, golden laminated French-butter pastry baked fresh every morning.",
    price_lkr: 850,
    image_url:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80",
    tag: "Baked Daily",
    is_available: true,
    is_featured: true,
  },
  {
    id: "item-9",
    category_id: "cat-food",
    category_name: "Food and Bakes",
    name: "Avocado & Herb Sourdough Tartine",
    slug: "avocado-herb-sourdough",
    description:
      "Toasted artisanal sourdough layered with smashed avocado, cherry tomatoes, toasted seeds, and lime.",
    price_lkr: 1650,
    image_url:
      "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=80",
    tag: "All-Day",
    is_available: true,
    is_featured: false,
  },
  {
    id: "item-10",
    category_id: "cat-special",
    category_name: "Special Items",
    name: "Kithul & Cardamom Cortado",
    slug: "kithul-cardamom-cortado",
    description:
      "Our Colombo signature—double espresso kissed with pure Sri Lankan kithul treacle and aromatic cardamom.",
    price_lkr: 1150,
    image_url:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=80",
    tag: "Colombo Signature",
    is_available: true,
    is_featured: true,
  },
];

export const FALLBACK_EVENTS = [
  {
    id: "evt-1",
    title: "Sunday Tabletop & Coffee Social",
    slug: "sunday-tabletop-coffee-social",
    summary:
      "Drop in solo or with friends for an afternoon of strategy games, party classics, and iced brews.",
    description:
      "Join our welcoming weekly board game gathering at TRACE Expert City. Whether you love Catan, Wingspan, Azul, or light card games like Codenames, our community hosts will match you with a table and teach the rules.",
    category: "Board Games",
    event_date: "2026-12-06",
    start_time: "2:30 PM",
    end_time: "6:00 PM",
    location: "The Third Place, Bay X, TRACE Expert City, Colombo 10",
    poster_url: "/images/event-board-games.jpg",
    registration_url: "https://wa.me/94772201989",
    capacity_label: "Open Community RSVP",
    status: "upcoming",
    is_published: true,
    is_featured: true,
  },
  {
    id: "evt-2",
    title: "Colombo Silent Reading Club",
    slug: "colombo-silent-reading-club",
    summary:
      "Bring any book you are reading—enjoy an hour of quiet companionable reading followed by optional conversation.",
    description:
      "No assigned reading, no pressure. Arrive, order your favorite Ceylon tea or flat white, settle into a sunlit corner for 60 minutes of uninterrupted reading, and stay afterward to swap book recommendations.",
    category: "Reading Club",
    event_date: "2026-12-11",
    start_time: "6:00 PM",
    end_time: "8:00 PM",
    location: "The Third Place, Bay X, TRACE Expert City, Colombo 10",
    poster_url: "/images/read-books.jpg",
    registration_url: "https://wa.me/94772201989",
    capacity_label: "16 Seats Available",
    status: "upcoming",
    is_published: true,
    is_featured: true,
  },
  {
    id: "evt-3",
    title: "Hand-Brewed Pour-Over Workshop",
    slug: "hand-brewed-pour-over-workshop",
    summary:
      "Learn grind calibration, water temperature, and pouring craft with our baristas.",
    description:
      "A hands-on morning session for coffee lovers looking to elevate their home brewing ritual. Taste three single-origin roasts side-by-side and practice V60 extraction techniques.",
    category: "Workshop",
    event_date: "2026-12-19",
    start_time: "9:30 AM",
    end_time: "11:30 AM",
    location: "The Third Place, Bay X, TRACE Expert City, Colombo 10",
    poster_url: "/images/event-workshop.jpg",
    registration_url: "https://wa.me/94772201989",
    capacity_label: "Limited to 12 Guests",
    status: "upcoming",
    is_published: true,
    is_featured: true,
  },
  {
    id: "evt-4",
    title: "Acoustic Evenings at TRACE",
    slug: "acoustic-evenings-at-trace",
    summary:
      "An intimate evening of unplugged music, specialty coffee, and warm conversation.",
    description:
      "We gathered local Colombo acoustic artists for a relaxed Friday evening under warm lamps, celebrating music and neighborhood community.",
    category: "Live Music",
    event_date: "2026-11-08",
    start_time: "6:30 PM",
    end_time: "9:00 PM",
    location: "The Third Place, Bay X, TRACE Expert City, Colombo 10",
    poster_url:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80",
    photos: [
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=900&q=80",
    ],
    registration_url: "",
    capacity_label: "Past Event",
    status: "past",
    is_published: true,
    is_featured: false,
  },
];

export const FALLBACK_GALLERY = [
  {
    id: "gal-1",
    title: "Morning Espresso Pour",
    alt_text: "Artisan latte art cups and fresh cake at The Third Place",
    category: "Coffee",
    image_url: "/images/gallery-coffee.jpg",
    display_order: 1,
  },
  {
    id: "gal-2",
    title: "TRACE Expert City Courtyard",
    alt_text: "Evening view of The Third Place brick heritage space at TRACE Expert City",
    category: "Interior",
    image_url: "/images/gallery-interior.jpg",
    display_order: 2,
  },
  {
    id: "gal-3",
    title: "Fresh Morning Pastries",
    alt_text: "Flaky croissants, brownies, and cookies at The Third Place",
    category: "Food",
    image_url: "/images/gallery-food.jpg",
    display_order: 3,
  },
  {
    id: "gal-4",
    title: "Afternoon Conversations",
    alt_text: "Community members conversing and collaborating at The Third Place",
    category: "Community",
    image_url: "/images/gallery-community.jpg",
    display_order: 4,
  },
  {
    id: "gal-5",
    title: "Weekend Tabletop Sessions",
    alt_text: "Friends building and playing together at a table at The Third Place",
    category: "Events",
    image_url: "/images/gallery-events.jpg",
    display_order: 5,
  },
  {
    id: "gal-6",
    title: "Quiet Reading Ritual",
    alt_text: "Take your latte, Leave the literature bookshelf at The Third Place",
    category: "Lifestyle",
    image_url: "/images/gallery-lifestyle.jpg",
    display_order: 6,
  },
  {
    id: "gal-7",
    title: "Make Your Dream Real",
    alt_text: "Takeaway coffee cup with handwritten note on a wooden table",
    category: "Coffee",
    image_url: "/images/gallery-cup-quote.jpg",
    display_order: 7,
  },
  {
    id: "gal-8",
    title: "Assorted Café Cookies",
    alt_text: "Freshly baked chocolate chip and double chocolate cookies on a platter",
    category: "Food",
    image_url: "/images/gallery-cookies.jpg",
    display_order: 8,
  },
  {
    id: "gal-9",
    title: "The Third Place Concept",
    alt_text: "The Third Place table card explaining the third place philosophy",
    category: "Lifestyle",
    image_url: "/images/gallery-concept-card.jpg",
    display_order: 9,
  },
  {
    id: "gal-10",
    title: "Chess Clock & Strategy",
    alt_text: "Chess clock and pieces set up for a match at The Third Place",
    category: "Events",
    image_url: "/images/gallery-chess-clock.jpg",
    display_order: 10,
  },
  {
    id: "gal-11",
    title: "Tabletop Chess Corner",
    alt_text: "Chessboard ready on a warm timber table beside a potted plant",
    category: "Events",
    image_url: "/images/gallery-chess-table.jpg",
    display_order: 11,
  },
  {
    id: "gal-12",
    title: "Coffee & Cake Table Spread",
    alt_text: "Specialty lattes, checkered biscuits, and chocolate cake on wooden trays",
    category: "Coffee",
    image_url: "/images/gallery-coffee-spread.jpg",
    display_order: 12,
  },
  {
    id: "gal-13",
    title: "Freshly Roasted Beans",
    alt_text: "Close-up of medium-roast specialty coffee beans",
    category: "Coffee",
    image_url: "/images/gallery-coffee-beans.jpg",
    display_order: 13,
  },
  {
    id: "gal-14",
    title: "Heart Latte Art",
    alt_text: "Velvety microfoam heart poured over rich espresso",
    category: "Coffee",
    image_url: "/images/gallery-latte-heart.jpg",
    display_order: 14,
  },
  {
    id: "gal-15",
    title: "Rosetta Pour",
    alt_text: "Classic rosetta latte art served in a ceramic cup",
    category: "Coffee",
    image_url: "/images/gallery-latte-rosetta.jpg",
    display_order: 15,
  },
  {
    id: "gal-16",
    title: "Botanical Shelf Details",
    alt_text: "Ceramic vase and coffee bean display on a timber shelf",
    category: "Interior",
    image_url: "/images/gallery-shelf-beans.jpg",
    display_order: 16,
  },
  {
    id: "gal-17",
    title: "The Espresso Bar",
    alt_text: "The Third Place counter, high stools, and brick wall emblem",
    category: "Interior",
    image_url: "/images/gallery-counter-sign.jpg",
    display_order: 17,
  },
  {
    id: "gal-18",
    title: "Counter Conversations",
    alt_text: "Guests chatting and ordering coffee at The Third Place bar",
    category: "Community",
    image_url: "/images/gallery-counter-guests.jpg",
    display_order: 18,
  },
  {
    id: "gal-19",
    title: "Sunlit Window Nook",
    alt_text: "Calm seating corner beside the bookshelf and indoor greenery",
    category: "Interior",
    image_url: "/images/gallery-reading-corner.jpg",
    display_order: 19,
  },
  {
    id: "gal-20",
    title: "Acoustic Live Evening",
    alt_text: "Live acoustic guitar and vocal performance against the brick wall",
    category: "Events",
    image_url: "/images/gallery-acoustic-singer.jpg",
    display_order: 20,
  },
  {
    id: "gal-21",
    title: "Creative Build Sessions",
    alt_text: "Colorful brick-built parrot from a weekend creative session",
    category: "Events",
    image_url: "/images/gallery-lego-parrot.jpg",
    display_order: 21,
  },
  {
    id: "gal-22",
    title: "Silky Microfoam Craft",
    alt_text: "Barista steaming milk on the espresso machine at The Third Place",
    category: "Coffee",
    image_url: "/images/gallery-barista-steam.jpg",
    display_order: 22,
  },
  {
    id: "gal-23",
    title: "Unplugged Cajón Rhythm",
    alt_text: "Musician playing cajón percussion during an evening gathering",
    category: "Events",
    image_url: "/images/gallery-cajon-music.jpg",
    display_order: 23,
  },
  {
    id: "gal-24",
    title: "Artisan Local Treats",
    alt_text: "Shelf of local Ceylon chocolates, traditional sweets, and handmade crafts",
    category: "Food",
    image_url: "/images/gallery-local-treats.jpg",
    display_order: 24,
  },
  {
    id: "gal-25",
    title: "Community Workshop Moment",
    alt_text: "Guests engaging together during a community gathering at The Third Place",
    category: "Community",
    image_url: "/images/gallery-community-activity.jpg",
    display_order: 25,
  },
  {
    id: "gal-26",
    title: "Deep Focus Chess Match",
    alt_text: "Guest concentrating over a chess board at The Third Place",
    category: "Events",
    image_url: "/images/gallery-chess-player.jpg",
    display_order: 26,
  },
  {
    id: "gal-27",
    title: "Evening Courtyard Social",
    alt_text: "Evening outdoor gathering under string lights outside the brick heritage café",
    category: "Events",
    image_url: "/images/gallery-courtyard-night.jpg",
    display_order: 27,
  },
  {
    id: "gal-28",
    title: "Books & Tabletop Shelf",
    alt_text: "Curated books, board games, and Take your latte Leave the literature card",
    category: "Lifestyle",
    image_url: "/images/gallery-books-games-shelf.jpg",
    display_order: 28,
  },
  {
    id: "gal-29",
    title: "Event Catering Spread",
    alt_text: "Platters of savory canapés and desserts prepared for a gathering",
    category: "Food",
    image_url: "/images/gallery-catering-spread.jpg",
    display_order: 29,
  },
  {
    id: "gal-30",
    title: "Tarts & Cookie Stand",
    alt_text: "Tiered pastry stand with tarts and cookies in the lounge",
    category: "Food",
    image_url: "/images/gallery-pastry-stand.jpg",
    display_order: 30,
  },
];

export async function getSiteSettings() {
  if (!isSupabaseConfigured()) return DEFAULT_SITE_SETTINGS;
  try {
    const supabase = await createClient();
    const { data } = await supabase.from("site_settings").select("*").limit(1).single();
    if (!data) return DEFAULT_SITE_SETTINGS;
    return {
      ...DEFAULT_SITE_SETTINGS,
      ...data,
      address:
        !data.address || data.address === "TRACE Expert City, Colombo 10, Sri Lanka"
          ? DEFAULT_SITE_SETTINGS.address
          : data.address,
      opening_hours:
        Array.isArray(data.opening_hours) && data.opening_hours.length > 0
          ? data.opening_hours
          : DEFAULT_SITE_SETTINGS.opening_hours,
      social_links: data.social_links || {},
    };
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}

export async function getPageContent(slug) {
  const fallback = FALLBACK_PAGES[slug] || FALLBACK_PAGES.home;
  if (!isSupabaseConfigured()) return fallback;
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("pages")
      .select("*")
      .eq("slug", slug)
      .eq("is_published", true)
      .single();
    return data ? { ...fallback, ...data } : fallback;
  } catch {
    return fallback;
  }
}

export async function getMenuData({ includeUnavailable = false } = {}) {
  if (!isSupabaseConfigured()) {
    return {
      categories: FALLBACK_MENU_CATEGORIES,
      items: FALLBACK_MENU_ITEMS,
    };
  }
  try {
    const supabase = await createClient();
    const [{ data: categories }, { data: items }] = await Promise.all([
      supabase
        .from("menu_categories")
        .select("*")
        .order("display_order", { ascending: true }),
      includeUnavailable
        ? supabase
            .from("menu_items")
            .select("*, menu_categories(name, slug)")
            .order("display_order", { ascending: true })
        : supabase
            .from("menu_items")
            .select("*, menu_categories(name, slug)")
            .eq("is_available", true)
            .order("display_order", { ascending: true }),
    ]);

    if (!categories?.length && !items?.length) {
      return {
        categories: FALLBACK_MENU_CATEGORIES,
        items: FALLBACK_MENU_ITEMS,
      };
    }

    const normalizedItems = (items || []).map((item) => ({
      ...item,
      category_name: item.menu_categories?.name || "Menu",
      category_slug: item.menu_categories?.slug || "",
    }));

    return {
      categories: categories || [],
      items: normalizedItems,
    };
  } catch {
    return {
      categories: FALLBACK_MENU_CATEGORIES,
      items: FALLBACK_MENU_ITEMS,
    };
  }
}

export async function getEvents({ includeUnpublished = false } = {}) {
  if (!isSupabaseConfigured()) return FALLBACK_EVENTS;
  try {
    const supabase = await createClient();
    let query = supabase
      .from("events")
      .select("*")
      .order("event_date", { ascending: true });

    if (!includeUnpublished) {
      query = query.eq("is_published", true);
    }

    const { data } = await query;
    return data?.length ? data : includeUnpublished ? [] : FALLBACK_EVENTS;
  } catch {
    return includeUnpublished ? [] : FALLBACK_EVENTS;
  }
}

export async function getEventBySlug(slug) {
  if (!isSupabaseConfigured()) {
    return FALLBACK_EVENTS.find((e) => e.slug === slug) || null;
  }
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("events")
      .select("*")
      .eq("slug", slug)
      .eq("is_published", true)
      .single();
    if (data) return data;
    return FALLBACK_EVENTS.find((e) => e.slug === slug) || null;
  } catch {
    return FALLBACK_EVENTS.find((e) => e.slug === slug) || null;
  }
}

export async function getGalleryImages({ includeUnpublished = false } = {}) {
  if (!isSupabaseConfigured()) return FALLBACK_GALLERY;
  try {
    const supabase = await createClient();
    let query = supabase
      .from("gallery")
      .select("*")
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (!includeUnpublished) {
      query = query.eq("is_published", true);
    }

    const { data } = await query;
    return data?.length ? data : includeUnpublished ? [] : FALLBACK_GALLERY;
  } catch {
    return includeUnpublished ? [] : FALLBACK_GALLERY;
  }
}
