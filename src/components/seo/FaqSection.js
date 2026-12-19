import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import JsonLd from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/seo/schema";

/** FAQ built only from verifiable facts (address/phone come from admin settings). */
export function buildFaqs(settings = {}) {
  const phone = settings.phone || "077 220 1989";
  const address = settings.address || "TRACE Expert City, Colombo 10, Sri Lanka";
  return [
    {
      q: "Where is The Third Place located?",
      a: `The Third Place is at ${address}. Use the Get Directions link on this page to open Google Maps.`,
    },
    {
      q: "How can I contact The Third Place?",
      a: `Call ${phone}, message us on WhatsApp, or send an enquiry through the contact form on this page.`,
    },
    {
      q: "What is a third place?",
      a: "A third place is a welcoming space that is not home (your first place) and not work (your second place), where people relax, meet friends, read, play and join community activities.",
    },
    {
      q: "Can I host a community event or book the space?",
      a: "Yes. Send a space booking enquiry from the Space page with your preferred date and group size, and our team will get back to you.",
    },
    {
      q: "Where can I see the menu and prices?",
      a: "The full menu with prices in Sri Lankan Rupees (LKR) is on the Menu page and is updated by our team.",
    },
  ];
}

export default function FaqSection({ settings }) {
  const faqs = buildFaqs(settings);
  return (
    <section className="py-20 bg-surface border-t border-brown/12">
      <JsonLd data={faqSchema(faqs)} />
      <Container>
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            eyebrow="FAQ"
            title="Frequently asked questions"
            align="center"
            className="mb-10"
          />
          <div className="space-y-3">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl bg-cream border border-brown/12 p-5 open:border-primary/40"
              >
                <summary className="cursor-pointer list-none font-display text-2xl font-semibold text-brown">
                  {f.q}
                </summary>
                <p className="font-sans text-sm leading-relaxed text-brown/75 mt-3">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
