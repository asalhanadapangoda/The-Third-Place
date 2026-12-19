import { notFound } from "next/navigation";
import { ArrowDown, ExternalLink, Users } from "lucide-react";
import { format, parseISO } from "date-fns";
import Container from "@/components/ui/Container";
import ContactForm from "@/components/forms/ContactForm";
import EventHeroCarousel from "@/components/events/EventHeroCarousel";
import EventGallerySection from "@/components/events/EventGallerySection";
import JsonLd from "@/components/seo/JsonLd";
import { eventSchema } from "@/lib/seo/schema";
import { getEventBySlug } from "@/lib/utils/data";

function formatShortDate(dateStr) {
  try {
    return format(parseISO(dateStr), "MMM dd, yyyy");
  } catch {
    return dateStr;
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) return { title: "Event Not Found" };
  const desc = (event.summary || event.description || "").slice(0, 155);
  return {
    title: event.title,
    description: desc,
    alternates: { canonical: `/events/${slug}` },
    openGraph: {
      title: event.title,
      description: desc,
      type: "article",
      ...(event.poster_url ? { images: [event.poster_url] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: event.title,
      ...(event.poster_url ? { images: [event.poster_url] } : {}),
    },
  };
}

export default async function EventDetailPage({ params }) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);

  if (!event) {
    notFound();
  }

  const isPastEvent = ["past", "completed"].includes(event.status);
  const customHeroPhotos = Array.isArray(event.hero_photos)
    ? event.hero_photos
      .filter((url) => typeof url === "string" && url.trim().length > 0)
      .slice(0, 3)
    : [];

  const customPhotos = Array.isArray(event.photos)
    ? event.photos.filter((url) => typeof url === "string" && url.trim().length > 0)
    : [];

  const galleryPhotos = customPhotos;

  // Hero carousel slides: up to 3 dedicated hero photos (falls back to poster + gallery photos)
  const heroSlides =
    customHeroPhotos.length > 0
      ? customHeroPhotos
      : Array.from(
        new Set([event.poster_url, ...galleryPhotos.slice(0, 2)].filter(Boolean))
      ).slice(0, 3);

  const dateRangeShort = event.end_date
    ? `${formatShortDate(event.event_date)} – ${formatShortDate(event.end_date)}`
    : formatShortDate(event.event_date);

  return (
    <div className="bg-cream">
      <JsonLd data={eventSchema(event)} />
      {/* 1. Full-Bleed Cinematic Hero Section (for both Completed & Upcoming events) */}
      <EventHeroCarousel
        title={event.title}
        summary={event.summary || event.description}
        category={event.category}
        formattedDate={dateRangeShort}
        location={event.location}
        slides={heroSlides}
      />

      {/* 2. Event Gallery, Register CTA, and Event Enquiry Form */}
      <section className="py-12 sm:py-16 lg:py-20 bg-cream">
        <Container className="space-y-12 sm:space-y-16">
          {/* Event Gallery (4-Column Grid + Lightbox) */}
          {galleryPhotos.length > 0 && (
            <EventGallerySection photos={galleryPhotos} eventTitle={event.title} />
          )}

          {/* Register Button */}
          {!isPastEvent && (
            <div
              className={`flex flex-col sm:flex-row items-center justify-between gap-5 rounded-3xl bg-surface border border-brown/12 p-6 sm:p-8 shadow-[var(--shadow-soft)] ${galleryPhotos.length > 0 ? "mt-4" : ""
                }`}
            >
              <div className="text-center sm:text-left">
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
                  Join This Gathering
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-brown mt-1">
                  Reserve your spot at The Third Place
                </h2>
              </div>

              {event.registration_url ? (
                <a
                  href={event.registration_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-sans text-sm font-medium text-cream hover:bg-primary-hover transition-colors shadow-[var(--shadow-soft)] shrink-0"
                >
                  <Users className="h-4 w-4" />
                  Register for this Event
                  <ExternalLink className="h-4 w-4" />
                </a>
              ) : (
                <a
                  href="#event-enquiry"
                  className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-sans text-sm font-medium text-cream hover:bg-primary-hover transition-colors shadow-[var(--shadow-soft)] shrink-0"
                >
                  <Users className="h-4 w-4" />
                  Register for this Event
                  <ArrowDown className="h-4 w-4" />
                </a>
              )}
            </div>
          )}

          {/* Event Enquiry Form ("Questions about this event?") — Upcoming events only */}
          {!isPastEvent && (
            <div
              id="event-enquiry"
              className="scroll-mt-24 max-w-3xl mx-auto rounded-3xl bg-surface border border-brown/12 p-5 sm:p-8 shadow-[var(--shadow-soft)]"
            >
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
                Event Enquiry
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-brown mt-1 mb-6">
                Questions about this event?
              </h2>
              <ContactForm defaultTopic="Event Registration" />
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
