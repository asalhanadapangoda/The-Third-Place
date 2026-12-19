# SEO Guide — The Third Place (TRACE Expert City, Colombo 10)

**Assumptions:** stack is Next.js 16 App Router (SSR/ISR, so crawlable HTML); the domain is `NEXT_PUBLIC_SITE_URL` (placeholder `https://thethirdplace.lk`); no `/blog` or `/play-read` route currently exists; hours, geo, price range and socials are only published once you enter verified values.

## 1. Prioritized plan
| # | Priority | Task | Status |
|---|---|---|---|
| 1 | Critical | Unique titles/descriptions, one `h1`/page, canonicals | Done in code |
| 2 | Critical | CafeOrCoffeeShop + Breadcrumb + Menu + Event + FAQ JSON-LD | Done in code |
| 3 | Critical | Claim and verify Google Business Profile | You (section 5) |
| 4 | High | Set real domain, `NEXT_PUBLIC_SITE_URL`, submit sitemap | You (section 3) |
| 5 | High | Add verified geo, price range, hours in admin Settings | You |
| 6 | High | Upload real photos to Cloudinary with descriptive alt text | You (admin) |
| 7 | Medium | Reviews + citations + local links | You (sections 5-7) |
| 8 | Medium | Launch a `/blog` (ideas in section 6) | Next build step |
| 9 | Ongoing | GA4, Search Console, Lighthouse monitoring | You (section 8) |

## 2. What is implemented (files)
- **Metadata / titles:** `src/app/layout.js` (default title, template `%s | The Third Place`, OG, Twitter, viewport, optional Search Console verification), per-page `metadata` with `alternates.canonical` in each `src/app/(website)/**/page.js`.
- **Headings:** `SectionHeading` accepts `as="h1"`; every page has exactly one `h1`.
- **JSON-LD:** `src/lib/seo/schema.js` (builders), `src/components/seo/JsonLd.js` (escaped output), `BreadcrumbJsonLd.js` (all inner pages), `FaqSection.js` (contact page), `Menu` on `/menu` (only when connected to Supabase, so sample prices are never published), `Event` on `/events/[slug]`, `CafeOrCoffeeShop` in `src/app/(website)/layout.js`.
- **Opening hours** from admin Settings (rows like `Monday – Friday` / `8:00 AM – 9:00 PM`) are converted to `openingHoursSpecification`; unparseable rows are skipped.
- **Technical:** `src/app/sitemap.js`, `src/app/robots.js` (blocks `/admin`, `/api`), `opengraph-image.js`, `poweredByHeader: false`, gzip, long image cache TTL, cache headers for `/fonts`, `/logo`, `/icons`.
- **Performance:** `next/image` (AVIF/WebP, responsive `sizes`, `priority` on hero, lazy elsewhere), `next/font` (self-hosted, `display: swap`), GA4 loaded `afterInteractive` only if configured.
- **Local SEO:** address and phone as real text on Contact + footer, embedded Google Map, `tel:` and WhatsApp links, Get Directions link.

## 3. Domain, HTTPS, www redirect (Vercel)
1. Vercel → Project → Settings → Domains: add `thethirdplace.lk` and `www.thethirdplace.lk`.
2. Mark the **non-www** as primary; Vercel auto-redirects `www` → apex with a 308. HTTPS certificates are automatic; HSTS is already sent by `next.config.mjs`.
3. Set `NEXT_PUBLIC_SITE_URL=https://thethirdplace.lk` (no trailing slash) in Vercel production env, then redeploy so canonicals, sitemap and OG URLs are correct.
4. Check that `http://`, `www.` and apex all end at one URL (`curl -I -L`).

## 4. Core Web Vitals checklist (LCP < 2.5s, CLS < 0.1, INP < 200ms)
- Upload hero photos at ≤ 2000px wide, quality ~80; Cloudinary serves `f_auto,q_auto`.
- Keep exactly one `priority` image per page (the hero).
- Always give `next/image` `fill` containers an aspect ratio (already done) to avoid layout shift.
- Keep third-party scripts to GA4 only; avoid chat widgets and sliders.
- Keep client components small (menu filter, gallery, forms only).
- Re-test on mobile with throttling after adding real photos.

## 5. Google Business Profile checklist
- [ ] Create/claim at business.google.com; primary category **Coffee shop** (add Café, Board game club only if true).
- [ ] Verify (postcard/phone/video).
- [ ] Name exactly **The Third Place** (no keywords stuffed).
- [ ] Address: TRACE Expert City, Colombo 10; place the pin exactly on the building.
- [ ] Phone `077 220 1989` (identical to the website) and website URL (use the homepage; add UTM `?utm_source=gbp` for GA4).
- [ ] Opening hours identical to admin Settings; set special hours for holidays.
- [ ] Add attributes (Wi-Fi, outdoor seating, dine-in, etc.) only if true.
- [ ] Upload 10+ real photos: exterior, interior, drinks, food, team; add more monthly.
- [ ] Add products/menu, link `/menu`; post weekly updates/events (copy from `/events`).
- [ ] Turn on messaging; answer Q&A; reply to every review.

**Review strategy:** build the link `https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID` (Place ID from Google's Place ID Finder; also stored in `NEXT_PUBLIC_GOOGLE_PLACE_ID`). Turn it into a QR code (any free QR generator), print for tables/receipts/counter. Ask happy customers in person, never incentivize reviews, reply to all reviews within 48h. Aim for steady growth (e.g. 4-8 new reviews/month).

## 6. Content strategy
**Page structure:** Home → Menu (plain HTML, already) → Our Story → Events (+ detail pages) → Space → Gallery → Contact (+FAQ) → Blog (add). Menu stays as crawlable HTML text, never PDF/image-only.

**10 long-tail blog ideas** (URL slug in brackets):
1. How to brew pour-over coffee at home: V60 step-by-step guide [`/blog/pour-over-guide`]
2. Sri Lankan coffee vs Ceylon tea: what to order at a Colombo café [`/blog/ceylon-tea-vs-coffee-colombo`]
3. Best cafés to work from in Colombo (what makes a good laptop-friendly café) [`/blog/work-friendly-cafes-colombo`]
4. Board game night ideas for friends in Colombo [`/blog/board-game-night-colombo`]
5. Flat white vs cortado vs latte: the difference explained [`/blog/flat-white-vs-cortado-vs-latte`]
6. What is a third place? Why every city needs one [`/blog/what-is-a-third-place`]
7. Single-origin vs blend coffee beans: which should you choose? [`/blog/single-origin-vs-blend`]
8. Iced coffee recipes for hot Colombo afternoons [`/blog/iced-coffee-recipes-colombo`]
9. Starting a book club in Colombo: venue tips and reading list ideas [`/blog/start-a-book-club-colombo`]
10. Things to do near Maradana and TRACE Expert City [`/blog/things-to-do-near-maradana`]

**Local backlink ideas:** TRACE Expert City and tenant company pages, nearby universities/student societies, Colombo events listings, local food bloggers and Instagram creators (invite, don't pay for links), Sri Lanka tourism/city guides, community groups hosting events at your space, coffee supplier "where to drink our beans" pages, local newsletters, and sponsorship of community meetups.

## 7. Local citations / directories (keep NAP identical everywhere)
Name: The Third Place · Address: TRACE Expert City, Colombo 10, Sri Lanka · Phone: 077 220 1989
- [ ] Google Business Profile  - [ ] Bing Places  - [ ] Apple Business Connect
- [ ] Facebook Page and Instagram bio (address + site link)
- [ ] TripAdvisor  - [ ] Foursquare  - [ ] OpenStreetMap
- [ ] Yelp (if active in your region)  - [ ] Sri Lankan directories (e.g. Yellow Pages Sri Lanka, LankaBusiness-style listings)
- [ ] Delivery/food apps you actually use (PickMe Food, Uber Eats)

## 8. Tracking setup
**Search Console:** search.google.com/search-console → Add property (Domain via DNS TXT preferred; or URL-prefix and set `NEXT_PUBLIC_GSC_VERIFICATION` to the HTML-tag token) → Sitemaps → submit `sitemap.xml` → request indexing for `/`, `/menu`, `/contact`.
**GA4:** analytics.google.com → create property + Web stream → copy `G-XXXXXXXXXX` into `NEXT_PUBLIC_GA_MEASUREMENT_ID` on Vercel → redeploy → mark key events (Contact form submit, WhatsApp click, Call click, Get Directions click) → link GA4 to Search Console.
**Lighthouse / PageSpeed audit checklist (mobile):**
- [ ] Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO = 100
- [ ] LCP element is the hero image, preloaded, < 2.5s
- [ ] No layout shift when fonts/images load (CLS < 0.1)
- [ ] No console errors, no mixed content
- [ ] All images have alt text and sizes; no oversized images
- [ ] `<html lang="en">`, viewport meta, tap targets ≥ 48px
- [ ] Rich Results Test passes for Home, Menu, an Event, Contact (FAQ)
- [ ] Run on `/`, `/menu`, `/events`, `/events/[slug]`, `/contact`, `/gallery`

## 9. Final pre-launch checklist
- [ ] Production `NEXT_PUBLIC_SITE_URL` set; canonical tags show the real domain
- [ ] Each page: unique title (~50-60 chars) and description (~150 chars), one h1
- [ ] Real photos uploaded with descriptive alt text and correct categories
- [ ] Opening hours, price range, geo entered (verified only); JSON-LD validated
- [ ] `sitemap.xml` and `robots.txt` load; `/admin` and `/api` not indexed
- [ ] HTTPS and www → apex redirect confirmed
- [ ] Contact page shows address + phone as text, map loads, `tel:` + WhatsApp work
- [ ] Menu live from Supabase (real prices) so Menu schema is output
- [ ] Open Graph preview checked (Facebook Sharing Debugger, WhatsApp)
- [ ] GA4 and Search Console connected, sitemap submitted
- [ ] Google Business Profile verified and matching NAP; review QR printed
- [ ] Citations created; first local backlinks requested
- [ ] Lighthouse mobile ≥ 90 on key pages
