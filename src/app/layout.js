import { headers } from "next/headers";
import { Cormorant_Garamond, Poppins } from "next/font/google";
import GoogleAnalytics from "@/components/seo/GoogleAnalytics";
import "./globals.css";

/**
 * Font loading: next/font self-hosts fonts at build time (no render-blocking
 * request to Google), uses font-display: swap, and preloads only used subsets.
 * Arsenica is mapped to Cormorant Garamond until licensed .woff2 files exist.
 */
const arsenica = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-arsenica",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1E5D54",
};

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "The Third Place | Coffee Shop & Café in Colombo 10",
    template: "%s | The Third Place",
  },
  description:
    "Specialty coffee, community events, board games and books at TRACE Expert City, Colombo 10. Not Home. Not Work. Just Right. Visit The Third Place.",
  keywords: [
    "coffee shop Colombo",
    "coffee shop Maradana",
    "café TRACE Expert City",
    "community events Colombo",
    "board game cafe Colombo",
    "The Third Place Colombo",
  ],
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icons/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/icons/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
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
  openGraph: {
    type: "website",
    locale: "en_LK",
    url: siteUrl,
    siteName: "The Third Place",
    title: "The Third Place — Not Home. Not Work. Just Right.",
    description:
      "Coffee shop and community space at TRACE Expert City, Colombo 10, Sri Lanka.",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Third Place — Not Home. Not Work. Just Right.",
    description:
      "Coffee shop and community space at TRACE Expert City, Colombo 10, Sri Lanka.",
  },
  verification: {
    google:
      process.env.NEXT_PUBLIC_GSC_VERIFICATION ||
      "m_dpWYpYAIE8yqr03Eubrlqk2B7_iy1KhsaZCce2KuA",
    other: {
      "msvalidate.01":
        process.env.NEXT_PUBLIC_BING_VERIFICATION ||
        "8077052C63AD1200361AFF5B2F3CA5D3",
    },
  },
};

export default async function RootLayout({ children }) {
  const nonce = (await headers()).get("x-nonce") || undefined;

  return (
    <html
      lang="en"
      className={`${arsenica.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-brown font-sans">
        {children}
        <GoogleAnalytics nonce={nonce} />
      </body>
    </html>
  );
}
