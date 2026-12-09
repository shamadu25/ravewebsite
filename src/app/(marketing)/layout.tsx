import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "../globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ChatWidgetLoader from "@/components/ai/ChatWidgetLoader";
import OrganizationSchema from "@/components/seo/OrganizationSchema";
import GoogleAnalytics from "@/components/seo/GoogleAnalytics";
import MetaPixel from "@/components/seo/MetaPixel";
import ClarityScript from "@/components/seo/ClarityScript";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://ravesoftsolutions.com"),
  title: {
    default: "RaveSoft Digital Solutions | Software Company in Ghana, Nigeria, Kenya & Africa",
    template: "%s | RaveSoft Digital Solutions",
  },
  description:
    "RaveSoft Digital Solutions is a Ghana-based software company building custom software, SaaS platforms, POS and ERP systems, websites, mobile apps and AI automation for businesses. Contact our Accra team to discuss project requirements and delivery across African markets.",
  keywords: [
    "RaveSoft Digital Solutions",
    "software company Ghana",
    "software development Ghana",
    "custom software development",
    "SaaS development",
    "POS software",
    "ERP software",
    "AI business automation",
    "mobile app development",
    "website design and development",
    "business software Africa",
  ],
  authors: [{ name: "RaveSoft Digital Solutions Ltd" }],
  creator: "RaveSoft Digital Solutions Ltd",
  publisher: "RaveSoft Digital Solutions Ltd",
  // The RaveSoft mark: vector for modern browsers, PNG/ICO fallbacks, and an opaque 180px icon for iOS home screens.
  icons: {
    icon: [
      { url: "/img/icon.svg", type: "image/svg+xml" },
      { url: "/img/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/img/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/img/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ravesoftsolutions.com",
    siteName: "RaveSoft Digital Solutions",
    title: "RaveSoft Digital Solutions | Software, SaaS & AI Automation",
    description:
      "Ghana-based software development company providing custom software, SaaS, POS, ERP, websites, mobile apps and AI automation for business clients across African markets.",
    images: [
      {
        url: "/api/og",
        width: 1200,
        height: 630,
        alt: "RaveSoft Digital Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RaveSoft Digital Solutions | Software, SaaS & AI Automation",
    description:
      "Custom software, SaaS platforms, POS, ERP, mobile apps, websites and AI automation from a Ghana-based technology team serving African businesses.",
    creator: "@ravesoftsolutions",
    images: ["/api/og"],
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full ${inter.variable}`}>
      <body className="min-h-full flex flex-col antialiased bg-white text-gray-900">
        <OrganizationSchema />
        <GoogleAnalytics />
        <MetaPixel />
        <ClarityScript />
        <Header />
        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">{children}</main>
        <Footer />
        <ChatWidgetLoader />
      </body>
    </html>
  );
}
