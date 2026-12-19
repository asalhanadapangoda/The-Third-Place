import { SITE_URL } from "@/lib/seo/schema";

const SITE_NAME = "The Third Place";

/**
 * Builds consistent, complete Next.js page metadata (title, description,
 * canonical URL, Open Graph, Twitter Card, and robots policy) for any route.
 */
export function buildPageMetadata({
  title,
  description,
  path = "/",
  type = "website",
  images,
  keywords,
  noIndex = false,
}) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl =
    normalizedPath === "/" ? SITE_URL : `${SITE_URL}${normalizedPath}`;
  const ogImages = images?.length
    ? images
    : [
        {
          url: `${SITE_URL}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: `${title} | ${SITE_NAME}`,
        },
      ];

  return {
    title,
    description,
    ...(keywords?.length ? { keywords } : {}),
    alternates: {
      canonical: normalizedPath,
    },
    openGraph: {
      type,
      locale: "en_LK",
      url: canonicalUrl,
      siteName: SITE_NAME,
      title: `${title} | ${SITE_NAME}`,
      description,
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: ogImages.map((img) => (typeof img === "string" ? img : img.url)),
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
            nocache: true,
            googleBot: {
              index: false,
              follow: false,
              noimageindex: true,
            },
          },
        }
      : {
          robots: {
            index: true,
            follow: true,
            googleBot: {
              index: true,
              follow: true,
              "max-video-preview": -1,
              "max-image-preview": "large",
              "max-snippet": -1,
            },
          },
        }),
  };
}
