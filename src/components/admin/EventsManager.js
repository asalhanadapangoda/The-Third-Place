"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Plus, Trash2, Edit2, Eye, EyeOff, Star, X } from "lucide-react";
import Button from "@/components/ui/Button";
import ImageUploader from "@/components/admin/ImageUploader";
import { deleteEvent, saveEvent, toggleEventPublished } from "@/actions/events";

const MAX_HERO_PHOTOS = 3;
const MAX_GALLERY_PHOTOS = 10;

const EMPTY_EVENT = {
  id: "",
  title: "",
  summary: "",
  category: "Community",
  event_date: "",
  location: "The Third Place, Bay X, TRACE Expert City, Colombo 10",
  poster_url: "",
  poster_public_id: "",
  hero_photos: [],
  photos: [],
  registration_url: "",
  status: "published",
  is_published: true,
  is_featured: false,
};

export default function EventsManager({ events = [] }) {
  const router = useRouter();
  const [form, setForm] = useState(EMPTY_EVENT);
  const [heroUrlInput, setHeroUrlInput] = useState("");
  const [galleryUrlInput, setGalleryUrlInput] = useState("");
  const [statusMsg, setStatusMsg] = useState("");
  const [saving, setSaving] = useState(false);

  const heroCount = Array.isArray(form.hero_photos) ? form.hero_photos.length : 0;
  const reachedHeroLimit = heroCount >= MAX_HERO_PHOTOS;

  const photoCount = Array.isArray(form.photos) ? form.photos.length : 0;
  const reachedPhotoLimit = photoCount >= MAX_GALLERY_PHOTOS;

  function addHeroPhotos(items) {
    const incoming = (Array.isArray(items) ? items : [items]).filter((it) => it?.url);
    if (incoming.length === 0) return;
    setForm((prev) => {
      const current = Array.isArray(prev.hero_photos) ? prev.hero_photos : [];
      const updated = [...current];
      let firstPublicId = prev.poster_public_id;
      for (const item of incoming) {
        const clean = String(item.url).trim();
        if (!clean || updated.includes(clean)) continue;
        if (updated.length >= MAX_HERO_PHOTOS) break;
        if (updated.length === 0 && item.publicId) {
          firstPublicId = item.publicId;
        }
        updated.push(clean);
      }
      return {
        ...prev,
        hero_photos: updated,
        poster_url: updated[0] || "",
        poster_public_id: firstPublicId,
      };
    });
  }

  function addHeroPhoto(url, publicId = "") {
    addHeroPhotos([{ url, publicId }]);
  }

  function removeHeroPhoto(index) {
    setForm((prev) => {
      const updated = (prev.hero_photos || []).filter((_, i) => i !== index);
      return {
        ...prev,
        hero_photos: updated,
        poster_url: updated[0] || "",
        poster_public_id: index === 0 ? "" : prev.poster_public_id,
      };
    });
  }

  function addGalleryPhotos(items) {
    const incoming = (Array.isArray(items) ? items : [items])
      .map((it) => (typeof it === "string" ? it : it?.url))
      .map((u) => String(u || "").trim())
      .filter(Boolean);
    if (incoming.length === 0) return;
    setForm((prev) => {
      const current = Array.isArray(prev.photos) ? prev.photos : [];
      const updated = [...current];
      for (const clean of incoming) {
        if (updated.includes(clean)) continue;
        if (updated.length >= MAX_GALLERY_PHOTOS) break;
        updated.push(clean);
      }
      return { ...prev, photos: updated };
    });
  }

  function addGalleryPhoto(url) {
    addGalleryPhotos([url]);
  }

  function removeGalleryPhoto(index) {
    setForm((prev) => ({
      ...prev,
      photos: (prev.photos || []).filter((_, i) => i !== index),
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setStatusMsg("");
    const heroPhotos = Array.isArray(form.hero_photos)
      ? form.hero_photos.filter(Boolean).slice(0, MAX_HERO_PHOTOS)
      : [];
    const res = await saveEvent({
      ...form,
      hero_photos: heroPhotos,
      poster_url: heroPhotos[0] || form.poster_url || "",
      description: form.summary || "",
      start_time: "",
      end_time: "",
      end_date: "",
      capacity_label: "",
      registration_url: form.registration_url || "",
    });
    setSaving(false);
    if (res.ok) {
      setStatusMsg(form.id ? "Event updated." : "Event created.");
      setForm(EMPTY_EVENT);
      setHeroUrlInput("");
      setGalleryUrlInput("");
      router.refresh();
    } else {
      setStatusMsg(res.error || "Could not save event.");
    }
  }

  return (
    <div className="space-y-10">
      {statusMsg && (
        <div className="rounded-xl bg-primary/10 border border-primary/25 px-4 py-3 font-sans text-sm text-primary">
          {statusMsg}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-surface border border-brown/12 p-5 sm:p-6 space-y-5"
      >
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold text-brown">
            {form.id ? "Edit Event" : "Create New Event"}
          </h2>
          {form.id && (
            <button
              type="button"
              onClick={() => {
                setForm(EMPTY_EVENT);
                setHeroUrlInput("");
                setGalleryUrlInput("");
              }}
              className="font-sans text-xs text-terracotta underline cursor-pointer"
            >
              Cancel Edit
            </button>
          )}
        </div>

        {/* Core Event Details matching Event Page Hero */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block font-sans text-xs uppercase tracking-wider text-brown/75 mb-1.5">
              Event Title *
            </label>
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. German - Sri Lanka Community Meetup"
              className="w-full rounded-xl border border-brown/20 bg-cream px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block font-sans text-xs uppercase tracking-wider text-brown/75 mb-1.5">
              Category Badge
            </label>
            <input
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              placeholder="e.g. Community Meetup, Workshop, Live Music"
              className="w-full rounded-xl border border-brown/20 bg-cream px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block font-sans text-xs uppercase tracking-wider text-brown/75 mb-1.5">
              Event Date *
            </label>
            <input
              type="date"
              required
              value={form.event_date}
              onChange={(e) => setForm({ ...form, event_date: e.target.value })}
              className="w-full rounded-xl border border-brown/20 bg-cream px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block font-sans text-xs uppercase tracking-wider text-brown/75 mb-1.5">
              Event Status *
            </label>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              className="w-full rounded-xl border border-brown/20 bg-cream px-3.5 py-2.5 text-sm"
            >
              <option value="published">Upcoming</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block font-sans text-xs uppercase tracking-wider text-brown/75 mb-1.5">
              Location *
            </label>
            <input
              required
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              placeholder="The Third Place, Bay X, TRACE Expert City, Colombo 10"
              className="w-full rounded-xl border border-brown/20 bg-cream px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block font-sans text-xs uppercase tracking-wider text-brown/75 mb-1.5">
              Registration Link (optional)
            </label>
            <input
              type="url"
              value={form.registration_url}
              onChange={(e) =>
                setForm({ ...form, registration_url: e.target.value })
              }
              placeholder="https://wa.me/94772201989 or registration form URL"
              className="w-full rounded-xl border border-brown/20 bg-cream px-3.5 py-2.5 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block font-sans text-xs uppercase tracking-wider text-brown/75 mb-1.5">
            Subtitle / Short Description
          </label>
          <textarea
            rows={2}
            value={form.summary}
            onChange={(e) => setForm({ ...form, summary: e.target.value })}
            placeholder="Shown below the event title in the hero banner..."
            className="w-full rounded-xl border border-brown/20 bg-cream px-3.5 py-2.5 text-sm"
          />
        </div>

        {/* Visibility & Homepage Feature Checkboxes */}
        <div className="flex flex-wrap gap-6 pt-1">
          <label className="inline-flex items-center gap-2 font-sans text-sm text-brown cursor-pointer">
            <input
              type="checkbox"
              checked={form.is_published}
              onChange={(e) =>
                setForm({ ...form, is_published: e.target.checked })
              }
              className="h-4 w-4 accent-primary"
            />
            Published
          </label>
          <label className="inline-flex items-center gap-2 font-sans text-sm text-brown cursor-pointer">
            <input
              type="checkbox"
              checked={form.is_featured}
              onChange={(e) =>
                setForm({ ...form, is_featured: e.target.checked })
              }
              className="h-4 w-4 accent-primary"
            />
            Featured on Homepage
          </label>
        </div>

        {/* Event Hero Banner Photos (Max 3) */}
        <div className="space-y-4 rounded-2xl border border-brown/12 bg-cream/60 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="font-sans text-xs font-semibold uppercase tracking-wider text-brown">
                Hero Banner Photos (Slideshow)
              </p>
              <p className="font-sans text-xs text-brown/65 mt-0.5">
                Upload up to {MAX_HERO_PHOTOS} photos for the full-bleed hero banner. Slide 1 is also used as the event card cover.
              </p>
            </div>
            <span
              className={`rounded-full px-3 py-1 font-sans text-xs font-semibold ${
                reachedHeroLimit
                  ? "bg-terracotta/15 text-terracotta"
                  : "bg-primary/10 text-primary"
              }`}
            >
              {heroCount} / {MAX_HERO_PHOTOS}
            </span>
          </div>

          {reachedHeroLimit ? (
            <p className="rounded-xl border border-terracotta/25 bg-terracotta/10 px-3.5 py-2.5 font-sans text-xs text-terracotta">
              Maximum {MAX_HERO_PHOTOS} hero banner photos reached. Remove one to replace it.
            </p>
          ) : (
            <>
              <ImageUploader
                folder="events"
                multiple
                maxFiles={MAX_HERO_PHOTOS - heroCount}
                label={`Add Hero Banner Photos (${MAX_HERO_PHOTOS - heroCount} remaining)`}
                value=""
                onUploadMultiple={(items) => addHeroPhotos(items)}
                onClear={() => {}}
              />

              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="url"
                  value={heroUrlInput}
                  onChange={(e) => setHeroUrlInput(e.target.value)}
                  placeholder="Or paste hero banner photo URL (https://...)"
                  className="flex-1 rounded-xl border border-brown/20 bg-cream px-3.5 py-2 text-sm"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (heroUrlInput.trim()) {
                      addHeroPhoto(heroUrlInput);
                      setHeroUrlInput("");
                    }
                  }}
                  className="rounded-xl bg-primary px-4 py-2 font-sans text-xs font-medium text-cream hover:bg-primary-hover transition-colors cursor-pointer shrink-0"
                >
                  Add URL
                </button>
              </div>
            </>
          )}

          {heroCount > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {form.hero_photos.map((photoUrl, idx) => (
                <div
                  key={photoUrl + idx}
                  className="group relative aspect-[16/10] overflow-hidden rounded-xl border border-brown/15 bg-surface"
                >
                  <Image
                    src={photoUrl}
                    alt={`Hero banner slide ${idx + 1}`}
                    fill
                    unoptimized
                    sizes="280px"
                    className="object-cover"
                  />
                  <span className="absolute bottom-2 left-2 rounded-full bg-brown/80 px-2.5 py-0.5 font-sans text-[11px] font-medium text-cream">
                    {idx === 0 ? "Slide 1 (Cover)" : `Slide ${idx + 1}`}
                  </span>
                  <button
                    type="button"
                    aria-label="Remove hero banner photo"
                    onClick={() => removeHeroPhoto(idx)}
                    className="absolute top-1.5 right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-brown/85 text-cream hover:bg-terracotta transition-colors cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Event Gallery Photos (Max 10) */}
        <div className="space-y-4 rounded-2xl border border-brown/12 bg-cream/60 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="font-sans text-xs font-semibold uppercase tracking-wider text-brown">
                Event Gallery Photos
              </p>
              <p className="font-sans text-xs text-brown/65 mt-0.5">
                Upload up to {MAX_GALLERY_PHOTOS} photos for the Event Gallery grid below the hero.
              </p>
            </div>
            <span
              className={`rounded-full px-3 py-1 font-sans text-xs font-semibold ${
                reachedPhotoLimit
                  ? "bg-terracotta/15 text-terracotta"
                  : "bg-primary/10 text-primary"
              }`}
            >
              {photoCount} / {MAX_GALLERY_PHOTOS}
            </span>
          </div>

          {reachedPhotoLimit ? (
            <p className="rounded-xl border border-terracotta/25 bg-terracotta/10 px-3.5 py-2.5 font-sans text-xs text-terracotta">
              Maximum {MAX_GALLERY_PHOTOS} gallery photos reached. Remove a photo to add a different one.
            </p>
          ) : (
            <>
              <ImageUploader
                folder="events"
                multiple
                maxFiles={MAX_GALLERY_PHOTOS - photoCount}
                label={`Bulk Upload Gallery Photos (${MAX_GALLERY_PHOTOS - photoCount} remaining)`}
                value=""
                onUploadMultiple={(items) => addGalleryPhotos(items)}
                onClear={() => {}}
              />

              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="url"
                  value={galleryUrlInput}
                  onChange={(e) => setGalleryUrlInput(e.target.value)}
                  placeholder="Or paste gallery photo URL (https://...)"
                  className="flex-1 rounded-xl border border-brown/20 bg-cream px-3.5 py-2 text-sm"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (galleryUrlInput.trim()) {
                      addGalleryPhoto(galleryUrlInput);
                      setGalleryUrlInput("");
                    }
                  }}
                  className="rounded-xl bg-primary px-4 py-2 font-sans text-xs font-medium text-cream hover:bg-primary-hover transition-colors cursor-pointer shrink-0"
                >
                  Add URL
                </button>
              </div>
            </>
          )}

          {photoCount > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3 pt-1">
              {form.photos.map((photoUrl, idx) => (
                <div
                  key={photoUrl + idx}
                  className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-brown/15 bg-surface"
                >
                  <Image
                    src={photoUrl}
                    alt={`Event gallery photo ${idx + 1}`}
                    fill
                    unoptimized
                    sizes="160px"
                    className="object-cover"
                  />
                  <button
                    type="button"
                    aria-label="Remove gallery photo"
                    onClick={() => removeGalleryPhoto(idx)}
                    className="absolute top-1.5 right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-brown/85 text-cream hover:bg-terracotta transition-colors cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <Button type="submit" variant="primary" disabled={saving}>
          <Plus className="h-4 w-4" />
          {saving ? "Saving..." : form.id ? "Update Event" : "Create Event"}
        </Button>
      </form>

      {/* Events List Table */}
      <div className="rounded-2xl bg-surface border border-brown/12 overflow-hidden">
        <div className="p-5 border-b border-brown/12">
          <h2 className="font-display text-2xl font-semibold text-brown">
            All Events ({events.length})
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left font-sans text-sm">
            <thead className="bg-cream/80 text-xs uppercase tracking-wider text-brown/70">
              <tr>
                <th className="px-5 py-3">Event</th>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3">Event Type</th>
                <th className="px-5 py-3">Visibility</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brown/10">
              {events.map((evt) => {
                const isCompleted = ["completed", "past"].includes(evt.status);
                const existingHeroPhotos =
                  Array.isArray(evt.hero_photos) && evt.hero_photos.length > 0
                    ? evt.hero_photos.slice(0, MAX_HERO_PHOTOS)
                    : evt.poster_url
                      ? [evt.poster_url]
                      : [];
                return (
                  <tr key={evt.id}>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-brown">{evt.title}</p>
                        {evt.is_featured && (
                          <span
                            title="Featured on Homepage"
                            className="inline-flex items-center gap-1 rounded-full bg-terracotta/15 px-2 py-0.5 text-[11px] font-medium text-terracotta"
                          >
                            <Star className="h-3 w-3 fill-current" />
                            Featured
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-brown/60">
                        {evt.category}
                        {existingHeroPhotos.length > 0
                          ? ` · ${existingHeroPhotos.length} hero`
                          : ""}
                        {Array.isArray(evt.photos) && evt.photos.length > 0
                          ? ` · ${evt.photos.length} gallery`
                          : ""}
                      </p>
                    </td>
                    <td className="px-5 py-3.5 text-brown/75 whitespace-nowrap">
                      {evt.event_date}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          isCompleted
                            ? "bg-brown/12 text-brown"
                            : "bg-primary/12 text-primary"
                        }`}
                      >
                        {isCompleted ? "Completed" : "Upcoming"}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <button
                        type="button"
                        onClick={async () => {
                          const res = await toggleEventPublished(evt.id, !evt.is_published);
                          if (res.ok) router.refresh();
                          else setStatusMsg(res.error || "Could not update visibility.");
                        }}
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs cursor-pointer ${
                          evt.is_published
                            ? "bg-primary/10 text-primary"
                            : "bg-terracotta/15 text-terracotta"
                        }`}
                      >
                        {evt.is_published ? (
                          <Eye className="h-3 w-3" />
                        ) : (
                          <EyeOff className="h-3 w-3" />
                        )}
                        {evt.is_published ? "Published" : "Hidden"}
                      </button>
                    </td>
                    <td className="px-5 py-3.5 text-right space-x-2 whitespace-nowrap">
                      <button
                        type="button"
                        aria-label={`Edit ${evt.title}`}
                        onClick={() =>
                          setForm({
                            id: evt.id,
                            title: evt.title,
                            summary: evt.summary || evt.description || "",
                            category: evt.category || "Community",
                            event_date: evt.event_date || "",
                            location:
                              evt.location ||
                              "The Third Place, Bay X, TRACE Expert City, Colombo 10",
                            poster_url: evt.poster_url || "",
                            poster_public_id: evt.poster_public_id || "",
                            hero_photos: existingHeroPhotos,
                            photos: Array.isArray(evt.photos)
                              ? evt.photos.slice(0, MAX_GALLERY_PHOTOS)
                              : [],
                            registration_url: evt.registration_url || "",
                            status: isCompleted ? "completed" : "published",
                            is_published: Boolean(evt.is_published),
                            is_featured: Boolean(evt.is_featured),
                          })
                        }
                        className="inline-flex p-1.5 rounded-lg text-primary hover:bg-primary/10 cursor-pointer"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete ${evt.title}`}
                        onClick={async () => {
                          const res = await deleteEvent(evt.id, evt.poster_public_id);
                          if (res.ok) {
                            setStatusMsg("Event deleted.");
                            router.refresh();
                          } else {
                            setStatusMsg(res.error || "Could not delete event.");
                          }
                        }}
                        className="inline-flex p-1.5 rounded-lg text-terracotta hover:bg-terracotta/10 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
