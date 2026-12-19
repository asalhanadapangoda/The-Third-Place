import Image from "next/image";
import {
  Mic,
  Crown,
  Music,
  Coffee,
  BookOpen,
  CalendarHeart,
  MessageCircle,
  Briefcase,
  Laptop,
  Gamepad2,
  ArrowDown,
  Check,
} from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import ContactForm from "@/components/forms/ContactForm";
import JsonLd from "@/components/seo/JsonLd";
import FaqSection, { SPACE_FAQS } from "@/components/seo/FaqSection";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { spaceServicesSchema } from "@/lib/seo/schema";
import { getPageContent } from "@/lib/utils/data";
import { getOptimizedImageUrl } from "@/lib/cloudinary/url";
import {
  ABOUT_TAGLINE,
  PODCAST_SPACE,
  SPACE_ZONES,
} from "@/lib/data/spaces";

export const metadata = buildPageMetadata({
  title: "Podcast Studio, Coworking & Space",
  description:
    "Explore The Third Place at Bay X, TRACE Expert City, Colombo 10: Podcast Space (from LKR 3,000/hr), Coworking Corner, Meeting & Events Spaces, and more.",
  path: "/space",
});

const ZONE_ICONS = {
  chess: Crown,
  music: Music,
  coffee: Coffee,
  library: BookOpen,
  events: CalendarHeart,
  neighbours: MessageCircle,
  meeting: Briefcase,
  coworking: Laptop,
  gaming: Gamepad2,
};

export default async function SpacePage() {
  const space = await getPageContent("space");

  return (
    <>
      <JsonLd data={spaceServicesSchema()} />
      {/* 1. Space Hero */}
      <section className="py-14 sm:py-24 bg-cream border-b border-brown/12">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                as="h1"
                eyebrow="Our Space — TRACE Expert City"
                title={space.title}
                description={ABOUT_TAGLINE}
              />
              <p className="font-sans text-base leading-relaxed text-brown/80">
                {space.body}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Button href="#space-booking" variant="primary" size="md">
                  Book a Space
                </Button>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] border border-brown/12 shadow-[var(--shadow-elevated)]">
                <Image
                  src={getOptimizedImageUrl(
                    !space.hero_image_url ||
                      space.hero_image_url.includes("photo-1554118811-1e0d58224f24")
                      ? "/images/community-gathering.jpg"
                      : space.hero_image_url,
                    { width: 1200 }
                  )}
                  alt="Warm botanical interior of The Third Place café at TRACE Expert City"
                  fill
                  priority
                  unoptimized
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* 2. Featured Spotlight: 01. Podcast Space (Compact Editorial Card) */}
          <div
            id="podcast-space"
            className="scroll-mt-24 mt-12 sm:mt-16 rounded-3xl bg-primary text-cream overflow-hidden shadow-[var(--shadow-elevated)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left: Framed Studio Photo */}
              <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[320px] lg:min-h-full overflow-hidden bg-brown group">
                <Image
                  src="/images/podcast-space.jpg"
                  alt="The Third Place Podcast Space studio with brick arches, armchairs, and dual-camera tripods"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-brown/65 via-transparent to-brown/20"
                />
                <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-2 rounded-full bg-brown/80 backdrop-blur-md border border-cream/20 px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.15em] text-cream">
                  <span className="h-2 w-2 rounded-full bg-terracotta animate-pulse" />
                  On Air · Ready to Record
                </div>
              </div>

              {/* Right: Compact Copy, Pricing & CTA */}
              <div className="lg:col-span-5 p-5 sm:p-6 lg:p-7 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-terracotta text-cream shrink-0">
                      <Mic className="h-4 w-4" />
                    </span>
                    <span className="rounded-full bg-cream/12 border border-cream/20 px-3 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-cream">
                      {PODCAST_SPACE.number} · Studio Space
                    </span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-cream leading-tight">
                    {PODCAST_SPACE.title}
                  </h2>

                  <p className="font-sans text-xs sm:text-sm leading-relaxed text-cream/85">
                    {PODCAST_SPACE.description}
                  </p>
                </div>

                {/* Compact 2-Column Pricing */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {PODCAST_SPACE.packages.map((pkg, idx) => (
                    <div
                      key={pkg.name}
                      className={`rounded-2xl p-4 border space-y-2 ${
                        idx === 1
                          ? "bg-cream text-brown border-cream shadow-md"
                          : "bg-cream/10 text-cream border-cream/20"
                      }`}
                    >
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] ${
                          idx === 1
                            ? "bg-terracotta/15 text-terracotta"
                            : "bg-cream/15 text-cream"
                        }`}
                      >
                        {pkg.name}
                      </span>
                      <div className="flex items-baseline gap-1.5 flex-wrap">
                        <span className="font-display text-2xl sm:text-3xl font-semibold">
                          {pkg.price}
                        </span>
                        <span
                          className={`font-sans text-[11px] ${
                            idx === 1 ? "text-brown/65" : "text-cream/75"
                          }`}
                        >
                          {pkg.unit}
                        </span>
                      </div>
                      {pkg.breakdown ? (
                        <ul className="space-y-1 pt-1.5 border-t border-brown/12">
                          {pkg.breakdown.map((line) => (
                            <li
                              key={line}
                              className="flex items-start gap-1.5 font-sans text-[11px] text-brown/80"
                            >
                              <Check className="h-3 w-3 text-primary shrink-0 mt-0.5" />
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="font-sans text-xs leading-relaxed text-cream/85">
                          {pkg.details}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Button
                    href="#space-booking"
                    variant="terracotta"
                    size="sm"
                    className="w-full sm:w-auto"
                  >
                    Book Podcast Space
                    <ArrowDown className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* 3. All 9 Other Curated Zones (02 – 10) */}
          <div className="mt-14 sm:mt-20 space-y-8">
            <SectionHeading
              eyebrow="Explore All Zones"
              title="Spaces built for focus, play, and community."
              description="From freshly pulled espresso and sunlit coworking corners to chess tables, music, and gaming—every corner has its own rhythm."
            />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SPACE_ZONES.map((zone) => {
                const Icon = ZONE_ICONS[zone.icon] || Coffee;
                return (
                  <div
                    key={zone.id}
                    className="rounded-2xl bg-surface border border-brown/12 p-6 space-y-3.5 hover:border-primary/35 hover:shadow-[var(--shadow-soft)] transition-all duration-200"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-sans text-xs font-semibold text-terracotta">
                        {zone.number}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-brown">
                      {zone.title}
                    </h3>
                    <p className="font-sans text-sm leading-relaxed text-brown/75">
                      {zone.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* 4. Space Booking Enquiry */}
      <section id="space-booking" className="scroll-mt-20 py-16 sm:py-20 bg-surface">
        <Container>
          <div className="mx-auto max-w-3xl">
            <SectionHeading
              eyebrow="Space Booking Enquiry"
              title="Book the Podcast Space, Meeting Space, or Events Space."
              description="Tell us your preferred date, package, and group size—our team at TRACE Expert City will help arrange your studio setup, seating, and refreshments."
              align="center"
              className="mb-10"
            />
            <div className="rounded-3xl bg-cream border border-brown/12 p-5 sm:p-10 shadow-[var(--shadow-soft)]">
              <ContactForm defaultTopic="Podcast Space Booking" showBookingFields />
            </div>
          </div>
        </Container>
      </section>

      {/* 5. Space & Booking FAQ (AEO) */}
      <FaqSection
        faqs={SPACE_FAQS}
        eyebrow="Space & Studio FAQ"
        title="Booking & coworking questions answered"
      />
    </>
  );
}
