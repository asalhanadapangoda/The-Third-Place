import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { getOptimizedImageUrl } from "@/lib/cloudinary/url";

export default function HeroSection({ page, settings }) {
  const heroTitle = page?.title || "Not Home. Not Work. Just Right.";
  const heroSubtitle =
    page?.subtitle ||
    "A warm specialty coffee shop and community space at TRACE Expert City, Colombo 10.";
  const rawHeroUrl = page?.hero_image_url;
  const heroImage = getOptimizedImageUrl(
    !rawHeroUrl || rawHeroUrl.includes("photo-1501339847302-ac426a4a7cbb")
      ? "/images/hero-feature.jpg"
      : rawHeroUrl,
    { width: 1400 }
  );

  return (
    <section className="relative overflow-hidden border-b border-brown/12 lg:min-h-[calc(100vh-3.5rem)] lg:flex lg:items-center">
      {/* Full-bleed Hero Background (animated WebP, static poster for reduced motion) */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <picture>
          <source
            media="(prefers-reduced-motion: reduce)"
            srcSet="/images/hero-bg-poster.webp"
            type="image/webp"
          />
          <source srcSet="/images/hero-bg.webp" type="image/webp" />
          <img
            src="/images/hero-bg-poster.webp"
            alt=""
            width={480}
            height={270}
            decoding="async"
            fetchPriority="low"
            className="h-full w-full object-cover object-center"
          />
        </picture>
        {/* Dark warm gradient overlay so text and card remain crisp and legible */}
        <div className="absolute inset-0 bg-gradient-to-r from-brown/85 via-brown/70 to-brown/50" />
      </div>

      <Container className="relative z-10 w-full py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:gap-10 lg:grid-cols-12 lg:items-center">
          {/* Editorial Copy — rendered immediately without opacity-0 gate for fast LCP */}
          <div className="lg:col-span-6 space-y-5">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.04] text-cream drop-shadow-sm">
              {heroTitle === "Not Home. Not Work. Just Right." ? (
                <>
                  Not Home. <span className="block">Not Work.</span>
                  <span className="italic text-[#7ED4C6]">Just Right.</span>
                </>
              ) : (
                heroTitle
              )}
            </h1>

            <p className="font-sans text-sm sm:text-base leading-relaxed text-cream/90 max-w-lg">
              {heroSubtitle} Come for specialty coffee and Ceylon brews—stay
              to relax, focus, read, play board games, meet friends, and join
              a welcoming Colombo community.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5 pt-1">
              <Button href="/menu" variant="primary" size="md" className="w-full sm:w-auto">
                Explore Menu
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="/space" variant="outlineLight" size="md" className="w-full sm:w-auto">
                Discover Our Space
              </Button>
            </div>
          </div>

          {/* Photography-First Hero Composition */}
          <div className="lg:col-span-6">
            <div className="relative max-w-[450px] mx-auto lg:ml-auto lg:mr-0">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.85rem] border border-cream/20 shadow-[var(--shadow-elevated)] bg-primary/10">
                <Image
                  src={heroImage}
                  alt={`${heroTitle} — The Third Place coffee shop at TRACE Expert City, Colombo`}
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 450px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brown/65 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between sm:justify-end sm:text-right gap-4 text-cream">
                  <div>
                    <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-cream/85">
                      Colombo’s Urban Botanical Café
                    </p>
                    <p className="font-display text-lg sm:text-xl italic leading-tight mt-0.5">
                      Sip · Chat · Play · Read · Join In
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating editorial badge */}
              <div className="hidden sm:flex absolute -bottom-5 -left-6 rounded-2xl bg-primary text-cream px-5 py-4 shadow-[var(--shadow-soft)] border border-cream/15 items-center gap-3">
                <div>
                  <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-cream/75">
                    Call or WhatsApp
                  </p>
                  <a
                    href={`tel:+${settings?.whatsapp_number || "94772201989"}`}
                    className="font-display text-2xl font-semibold text-cream hover:underline"
                  >
                    {settings?.phone || "077 220 1989"}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
