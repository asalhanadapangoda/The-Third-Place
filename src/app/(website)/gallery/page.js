import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { imageGallerySchema } from "@/lib/seo/schema";
import { getGalleryImages } from "@/lib/utils/data";

export const metadata = buildPageMetadata({
  title: "Café Photo Gallery, Colombo 10",
  description:
    "Browse photographs of specialty coffee, fresh bakes, our botanical interior, community moments, and events at The Third Place, Colombo 10.",
  path: "/gallery",
});

export default async function GalleryPage() {
  const images = await getGalleryImages();

  return (
    <section className="py-16 sm:py-24 bg-cream">
      <JsonLd data={imageGallerySchema(images)} />
      <Container>
        <SectionHeading
          as="h1"
          eyebrow="Gallery"
          title="Life inside The Third Place."
          description="Filter moments across coffee, food, our botanical interior, community tables, and Colombo gatherings."
          className="mb-12"
        />
        <GalleryGrid images={images} />
      </Container>
    </section>
  );
}
