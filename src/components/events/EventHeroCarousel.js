"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, MapPin } from "lucide-react";
import Container from "@/components/ui/Container";
import { getOptimizedImageUrl } from "@/lib/cloudinary/url";

export default function EventHeroCarousel({
  title,
  summary,
  category,
  formattedDate,
  location,
  slides = [],
}) {
  const validSlides = slides.filter(Boolean);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (validSlides.length <= 1 || paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % validSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [validSlides.length, paused]);

  const currentIndex = activeIndex < validSlides.length ? activeIndex : 0;

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full min-h-[560px] h-[85svh] sm:min-h-[660px] sm:h-[90svh] lg:min-h-[760px] lg:h-[95vh] flex flex-col justify-between overflow-hidden bg-brown"
    >
      {/* Full-Bleed Background Slides */}
      <div className="absolute inset-0">
        {validSlides.length > 0 ? (
          validSlides.map((slideUrl, idx) => (
            <div
              key={slideUrl + idx}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                idx === currentIndex ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <Image
                src={getOptimizedImageUrl(slideUrl, { width: 1920 })}
                alt={`${title} banner ${idx + 1}`}
                fill
                priority={idx === 0}
                fetchPriority={idx === 0 ? "high" : undefined}
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
          ))
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-brown via-primary/80 to-brown" />
        )}

        {/* Bottom & Left Espresso Gradient Scrim (keeps upper photo bright & vibrant) */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-brown/95 via-brown/45 to-brown/10"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-brown/75 via-brown/25 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Top Back Link */}
      <div className="relative z-10 pt-5 sm:pt-7">
        <Container>
          <Link
            href="/events"
            className="inline-flex items-center gap-2 rounded-full bg-brown/55 backdrop-blur-md border border-cream/20 px-4 py-2 font-sans text-xs sm:text-sm font-medium text-cream hover:bg-primary hover:border-primary transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            Back to All Events
          </Link>
        </Container>
      </div>

      {/* Bottom-Left Hero Content + Bottom-Right Slide Dots */}
      <div className="relative z-10 pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pb-28">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-4xl space-y-5 sm:space-y-6">
              {/* Category Badge Pill */}
              {category && (
                <div>
                  <span className="inline-flex items-center rounded-full bg-terracotta px-4 py-1.5 font-sans text-xs sm:text-[13px] font-semibold uppercase tracking-[0.16em] text-cream shadow-sm">
                    {category}
                  </span>
                </div>
              )}

              {/* Large Event Title */}
              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-semibold leading-[1.04] text-cream drop-shadow-sm">
                {title}
              </h1>

              {/* Italic Subtitle with Vertical Accent Line */}
              {summary && (
                <p className="border-l-[3px] border-terracotta pl-4 sm:pl-5 font-sans text-base sm:text-lg lg:text-xl italic leading-relaxed text-cream/90 max-w-3xl">
                  {summary}
                </p>
              )}

              {/* Compact Translucent Date + Location Pill Bar */}
              {(formattedDate || location) && (
                <div className="pt-1">
                  <div className="inline-flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl bg-brown/80 backdrop-blur-md border border-cream/15 px-5 py-3 font-sans text-xs sm:text-sm font-medium uppercase tracking-[0.1em] text-cream shadow-lg">
                    {formattedDate && (
                      <span className="inline-flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-terracotta shrink-0" />
                        <span>{formattedDate}</span>
                      </span>
                    )}
                    {formattedDate && location && (
                      <span className="hidden sm:inline text-cream/30">|</span>
                    )}
                    {location && (
                      <span className="inline-flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-terracotta shrink-0" />
                        <span>{location}</span>
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom-Right Slide Indicator Dots */}
            {validSlides.length > 1 && (
              <div
                className="flex items-center gap-2 self-start sm:self-end pb-1"
                role="tablist"
                aria-label="Event hero slides"
              >
                {validSlides.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={idx === currentIndex}
                    aria-label={`View slide ${idx + 1}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === currentIndex
                        ? "w-6 bg-terracotta"
                        : "w-2 bg-cream/45 hover:bg-cream/80"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </Container>
      </div>
    </section>
  );
}
