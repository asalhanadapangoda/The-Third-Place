import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import JsonLd from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/seo/schema";

/** FAQ built only from verifiable facts (address/phone come from admin settings). */
export function buildFaqs(settings = {}) {
  const phone = settings.phone || "077 220 1989";
  const address =
    settings.address || "The Third Place, Bay X, TRACE Expert City, Colombo 10";
  return [
    {
      q: "Where is The Third Place located?",
      a: `The Third Place is located at ${address}, Sri Lanka. Use the Get Directions link on this page to open Google Maps.`,
    },
    {
      q: "What are the opening hours of The Third Place?",
      a: "The Third Place is open Monday through Friday from 8:30 AM to 7:30 PM. For special event hours or private bookings, call or message us on WhatsApp.",
    },
    {
      q: "How can I contact The Third Place?",
      a: `Call ${phone}, message us on WhatsApp, or send an enquiry through the contact form on this page.`,
    },
    {
      q: "What is a third place?",
      a: "A third place is a welcoming community space outside home (your first place) and work (your second place), where people pause for specialty coffee, focused work, books, board games, and real conversation.",
    },
    {
      q: "Can I book the Podcast Space, Meeting Space, or Events Space?",
      a: "Yes. The Podcast Space is available at LKR 3,000/hour (Space Only) or LKR 25,000 for the Full Setup (equipment & mics + audio/video editing). Send a booking enquiry on the Space page with your preferred date and group size.",
    },
    {
      q: "Where can I see the menu and prices?",
      a: "The full menu with prices in Sri Lankan Rupees (LKR) is published on the Menu page, including hot and iced coffee, Ceylon teas, matcha, croissants, and cookies.",
    },
  ];
}

export const SPACE_FAQS = [
  {
    q: "How much does it cost to book the Podcast Space at The Third Place?",
    a: "Podcast Space bookings start at LKR 3,000 per hour for Space Only (bring your own gear), or LKR 25,000 for the Full Setup complete package (LKR 15,000 for equipment & clip-on mic setup plus LKR 10,000 for audio/video editing).",
  },
  {
    q: "Is The Third Place suitable for coworking and remote work in Colombo 10?",
    a: "Yes. Our Coworking Corner at Bay X, TRACE Expert City is built for freelancers, founders, and remote workers looking for calm desks, specialty espresso, and community energy.",
  },
  {
    q: "Can I host a team meeting, workshop, or community event here?",
    a: "Yes. We offer a dedicated Meeting Space for pitches and team brainstorms, plus a flexible Events Space for workshops, panel talks, and meetups. Submit your preferred date and guest count via the Space Booking Enquiry form above.",
  },
  {
    q: "Are board games, chess, and books available for walk-in visitors?",
    a: "Yes. Visitors can enjoy our Chess Corner, Mini Library, Music Corner, Gaming Corner, and Neighbours Nook alongside freshly brewed coffee and bakes.",
  },
];

export default function FaqSection({
  settings,
  faqs: customFaqs,
  eyebrow = "FAQ",
  title = "Frequently asked questions",
}) {
  const faqs = customFaqs || buildFaqs(settings);
  return (
    <section className="py-16 sm:py-20 bg-surface border-t border-brown/12">
      <JsonLd data={faqSchema(faqs)} />
      <Container>
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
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
