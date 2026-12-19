import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/seo/JsonLd";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { siteGraphSchema } from "@/lib/seo/schema";
import { getSiteSettings } from "@/lib/utils/data";

export default async function WebsiteLayout({ children }) {
  const settings = await getSiteSettings();

  return (
    <div className="flex min-h-screen flex-col bg-cream text-brown">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:font-sans focus:text-sm focus:font-medium focus:text-cream focus:shadow-lg"
      >
        Skip to main content
      </a>
      <JsonLd data={siteGraphSchema(settings)} />
      <BreadcrumbJsonLd />
      <Header settings={settings} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer settings={settings} />
    </div>
  );
}
