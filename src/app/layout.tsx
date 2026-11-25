import type { Metadata } from "next";
import "./globals.css";
import { SiteChrome } from "@/components/SiteChrome";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.glowlifefocus.com"),
  title: {
    default: "GlowLifeFocus — Skincare, Wellness, Home & Everyday Buying Guides (2026)",
    template: "%s | GlowLifeFocus",
  },
  description:
    "Specification-based consumer buying guides, ingredient compatibility tools, and multi-year cost comparisons across skincare, sleep wellness, home filtration, apparel, and everyday tech.",
  openGraph: {
    siteName: "GlowLifeFocus",
    type: "website",
    locale: "en_US",
    url: "https://www.glowlifefocus.com",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="referrer" content="unsafe-url" />
      </head>
      <body className="antialiased">
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
