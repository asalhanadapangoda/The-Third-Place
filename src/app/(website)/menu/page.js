import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import MenuCatalog from "@/components/menu/MenuCatalog";

export const metadata = {
  title: "Menu",
  description:
    "Explore The Third Place menu in LKR—hot beverages, cold beverages, savory & sweets, and teas at TRACE Expert City, Colombo 10.",
};

export default function MenuPage() {
  return (
    <section className="py-16 sm:py-24 bg-cream">
      <Container>
        <SectionHeading
          eyebrow="Sip — Menu"
          title="Coffee, Ceylon teas & kitchen bakes."
          description="Every cup is crafted fresh to order at The Third Place, TRACE Expert City, Colombo 10. All prices are in Sri Lankan Rupees (LKR)."
          className="mb-12"
        />
        <MenuCatalog />
      </Container>
    </section>
  );
}
