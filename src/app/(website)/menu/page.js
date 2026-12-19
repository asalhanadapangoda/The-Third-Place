import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import MenuCatalog from "@/components/menu/MenuCatalog";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { menuSchema } from "@/lib/seo/schema";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { getMenuData } from "@/lib/utils/data";

export const metadata = buildPageMetadata({
  title: "Coffee, Tea & Bakes Menu in Colombo",
  description:
    "Browse The Third Place menu in LKR: specialty hot and iced coffee, Ceylon tea, ceremonial matcha, croissants, and cookies at TRACE Expert City, Colombo 10.",
  path: "/menu",
});

export default async function MenuPage() {
  const { categories, items } = await getMenuData();
  // Menu schema is only published from real (admin-managed) data, never from sample placeholders.
  const schema = isSupabaseConfigured() ? menuSchema(categories, items) : null;

  return (
    <section className="py-16 sm:py-24 bg-cream">
      <JsonLd data={schema} />
      <Container>
        <SectionHeading
          as="h1"
          eyebrow="Sip — Menu"
          title="Coffee, Ceylon teas & kitchen bakes."
          description="Every cup is crafted fresh to order at TRACE Expert City, Colombo 10. All prices are in Sri Lankan Rupees (LKR)."
          className="mb-12"
        />
        <MenuCatalog categories={categories} items={items} />
      </Container>
    </section>
  );
}
