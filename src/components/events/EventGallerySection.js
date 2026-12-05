"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { getOptimizedImageUrl } from "@/lib/cloudinary/url";

export default function EventGallerySection({ photos = [], eventTitle = "Event" }) {
  const [activeIdx, setActiveIdx] = useState(null);

  const validPhotos = photos.filter(Boolean);
  const isOpen = activeIdx !== null;

  const handleClose = useCallback(() => setActiveIdx(null), []);
  const handlePrev = useCallback(() => {
    setActiveIdx((prev) =>
      prev === null ? null : (prev - 1 + validPhotos.length) % validPhotos.length
    );
  }, [validPhotos.length]);
  const handleNext = useCallback(() => {
    setActiveIdx((prev) =>
      prev === null ? null : (prev + 1) % validPhotos.length
    );
  }, [validPhotos.length]);

  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e) {
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, handleClose, handlePrev, handleNext]);

  if (validPhotos.length === 0) return null;

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Section Heading with Vertical Brand Accent Bar */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <span
            className="h-8 sm:h-9 w-1.5 rounded-full bg-terracotta shrink-0"
            aria-hidden="true"
          />
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-brown">
            Event Gallery
          </h2>
        </div>
        <span className="rounded-full bg-surface border border-brown/12 px-3 py-1 font-sans text-xs font-medium text-brown/70">
          {validPhotos.length} {validPhotos.length === 1 ? "Photo" : "Photos"}
        </span>
      </div>

      {/* 4-Column Responsive Gallery Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {validPhotos.map((photoUrl, idx) => (
          <button
            key={photoUrl + idx}
            type="button"
            onClick={() => setActiveIdx(idx)}
            aria-label={`Open ${eventTitle} photo ${idx + 1} of ${validPhotos.length}`}
            className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-brown/12 bg-surface shadow-[var(--shadow-soft)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Image
              src={getOptimizedImageUrl(photoUrl, { width: 800, height: 600 })}
              alt={`${eventTitle} gallery photo ${idx + 1}`}
              fill
              unoptimized
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div
              className="absolute inset-0 bg-brown/0 group-hover:bg-brown/15 transition-colors duration-300"
              aria-hidden="true"
            />
          </button>
        ))}
      </div>

      {/* Fullscreen Accessible Lightbox */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${eventTitle} photo ${activeIdx + 1} of ${validPhotos.length}`}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-brown/92 p-3 sm:p-8 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl sm:rounded-3xl bg-cream border border-brown/20 shadow-2xl"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-brown/12 bg-surface px-4 py-3 sm:px-6">
              <p className="font-sans text-xs sm:text-sm font-medium text-brown truncate">
                {eventTitle}{" "}
                <span className="text-brown/60">
                  · {activeIdx + 1} / {validPhotos.length}
                </span>
              </p>
              <button
                type="button"
                aria-label="Close gallery"
                onClick={handleClose}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-cream border border-brown/15 text-brown hover:bg-primary hover:text-cream transition-colors cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Image Stage */}
            <div className="relative aspect-[4/3] sm:aspect-[16/10] max-h-[75dvh] w-full bg-brown">
              <Image
                src={getOptimizedImageUrl(validPhotos[activeIdx], { width: 1600 })}
                alt={`${eventTitle} gallery photo ${activeIdx + 1}`}
                fill
                unoptimized
                sizes="95vw"
                className="object-contain"
              />

              {validPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={handlePrev}
                    className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-brown/75 text-cream border border-cream/20 hover:bg-primary transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={handleNext}
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-brown/75 text-cream border border-cream/20 hover:bg-primary transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
