import ContactSection from "@/components/home/ContactSection";
import FaqSection from "@/components/seo/FaqSection";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { contactPageSchema } from "@/lib/seo/schema";
import { getSiteSettings } from "@/lib/utils/data";

export const metadata = buildPageMetadata({
  title: "Contact & Directions, TRACE Expert City",
  description:
    "Visit The Third Place at Bay X, TRACE Expert City, Colombo 10 (Mon–Fri, 8:30 AM – 7:30 PM). Call 077 220 1989, message us on WhatsApp, or send an enquiry.",
  path: "/contact",
});

export default async function ContactPage() {
  const settings = await getSiteSettings();
  return (
    <>
      <JsonLd data={contactPageSchema()} />
      <ContactSection settings={settings} asH1 />
      <FaqSection settings={settings} />
    </>
  );
}
