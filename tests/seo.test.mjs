import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

import {
  aboutPageSchema,
  breadcrumbSchema,
  CAFE_ID,
  contactPageSchema,
  eventListSchema,
  eventSchema,
  faqSchema,
  imageGallerySchema,
  menuSchema,
  siteGraphSchema,
  spaceServicesSchema,
  WEBSITE_ID,
} from "../src/lib/seo/schema.js";
import {
  detectDuplicateMetadata,
  validateHeadingOrder,
  validateJsonLd,
  validateMetadata,
} from "../src/lib/seo/validate.js";

test("Root siteGraphSchema links CafeOrCoffeeShop and WebSite via @id", () => {
  const graph = siteGraphSchema({
    site_name: "The Third Place",
    whatsapp_number: "94772201989",
    opening_hours: [{ days: "Monday – Friday", time: "8:30 AM – 7:30 PM" }],
  });

  const result = validateJsonLd(graph, "siteGraphSchema");
  assert.equal(result.valid, true, result.issues.join("; "));
  assert.equal(graph["@graph"].length, 2);
  assert.equal(graph["@graph"][0]["@id"], CAFE_ID);
  assert.equal(graph["@graph"][1]["@id"], WEBSITE_ID);
  assert.equal(graph["@graph"][1].publisher["@id"], CAFE_ID);
  assert.ok(graph["@graph"][0].logo.url.endsWith("/logo/the-third-place-logo.png"));
});

test("All page-level Schema.org builders produce valid JSON-LD", () => {
  const schemas = [
    ["aboutPageSchema", aboutPageSchema()],
    ["contactPageSchema", contactPageSchema()],
    ["spaceServicesSchema", spaceServicesSchema()],
    [
      "breadcrumbSchema",
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Space", path: "/space" },
      ]),
    ],
    [
      "faqSchema",
      faqSchema([
        { q: "Where is The Third Place?", a: "Bay X, TRACE Expert City, Colombo 10." },
      ]),
    ],
    [
      "imageGallerySchema",
      imageGallerySchema([
        { title: "Morning Espresso", alt_text: "Latte art", image_url: "/images/gallery-coffee.jpg" },
      ]),
    ],
    [
      "eventListSchema",
      eventListSchema([{ slug: "chess-night", title: "Friday Chess Night" }]),
    ],
    [
      "eventSchema",
      eventSchema({
        slug: "chess-night",
        title: "Friday Chess Night",
        summary: "Community chess evening at TRACE Expert City.",
        event_date: "2026-12-25",
        status: "published",
      }),
    ],
    [
      "menuSchema",
      menuSchema(
        [{ id: "c1", name: "Hot Coffee" }],
        [{ category_id: "c1", name: "Flat White", price_lkr: 750, is_available: true }]
      ),
    ],
  ];

  for (const [name, schema] of schemas) {
    const check = validateJsonLd(schema, name);
    assert.equal(check.valid, true, `${name}: ${check.issues.join("; ")}`);
  }
});

test("Metadata validator catches missing fields and duplicate titles", () => {
  const good = validateMetadata(
    {
      title: "Our Space — Podcast Studio & Coworking",
      description:
        "Explore The Third Place at Bay X, TRACE Expert City, Colombo 10 with Podcast Space, Coworking Corner, and Espresso Bar.",
      alternates: { canonical: "/space" },
      openGraph: { title: "Our Space", description: "Podcast Studio & Coworking" },
      twitter: { card: "summary_large_image" },
    },
    "/space"
  );
  assert.equal(good.valid, true, good.issues.join("; "));

  const dup = detectDuplicateMetadata([
    { path: "/a", meta: { title: "Same Title Here", description: "Unique A" } },
    { path: "/b", meta: { title: "Same Title Here", description: "Unique B" } },
  ]);
  assert.equal(dup.valid, false);
});

test("Heading hierarchy validator enforces single H1 and no skipped levels", () => {
  assert.equal(validateHeadingOrder([1, 2, 3, 2]).valid, true);
  assert.equal(validateHeadingOrder([1, 3]).valid, false);
  assert.equal(validateHeadingOrder([1, 1]).valid, false);
});

test("Every public website page exports metadata and canonical configuration", () => {
  const publicPages = [
    "src/app/(website)/story/page.js",
    "src/app/(website)/space/page.js",
    "src/app/(website)/menu/page.js",
    "src/app/(website)/events/page.js",
    "src/app/(website)/events/[slug]/page.js",
    "src/app/(website)/gallery/page.js",
    "src/app/(website)/contact/page.js",
  ];

  for (const rel of publicPages) {
    const content = fs.readFileSync(path.resolve(rel), "utf8");
    assert.match(
      content,
      /export (const metadata|async function generateMetadata)/,
      `${rel} must export metadata or generateMetadata`
    );
    assert.match(
      content,
      /buildPageMetadata|alternates:\s*\{\s*canonical:/,
      `${rel} must configure a canonical URL`
    );
  }
});

test("Admin layout enforces noindex policy and robots.js protects private routes", () => {
  const adminLayout = fs.readFileSync(
    path.resolve("src/app/admin/layout.js"),
    "utf8"
  );
  assert.match(adminLayout, /index:\s*false/);
  assert.match(adminLayout, /follow:\s*false/);

  const robotsFile = fs.readFileSync(path.resolve("src/app/robots.js"), "utf8");
  assert.match(robotsFile, /"\/admin"/);
  assert.match(robotsFile, /"\/api"/);
  assert.match(robotsFile, /OAI-SearchBot/);
  assert.match(robotsFile, /PerplexityBot/);
});

test("GEO llms.txt exists with verified NAP and pricing facts", () => {
  const llms = fs.readFileSync(path.resolve("public/llms.txt"), "utf8");
  assert.match(llms, /The Third Place/);
  assert.match(llms, /Bay X, TRACE Expert City, Colombo 10/);
  assert.match(llms, /077 220 1989/);
  assert.match(llms, /LKR 3,000/);
  assert.match(llms, /LKR 25,000/);
});
