import ContactSection from "@/components/home/ContactSection";
import FaqSection from "@/components/seo/FaqSection";
import { getSiteSettings } from "@/lib/utils/data";

export const metadata = {
  title: "Contact & Directions, TRACE Expert City",
  description:
    "Visit The Third Place at TRACE Expert City, Colombo 10. Call 077 220 1989, message us on WhatsApp, get directions or send an enquiry.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const settings = await getSiteSettings();
  return (
    <>
      <ContactSection settings={settings} asH1 />
      <FaqSection settings={settings} />
    </>
  );
}
