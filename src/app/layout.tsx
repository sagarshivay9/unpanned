import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { AdSlotHeader, AdSlotFooter } from "@/components/AdSlots";

// Inter (body) and JetBrains Mono (data/ratings/prices) are optimized via next/font.
// Clash Display (headline face) is not available on Google Fonts, so it is loaded
// via Fontshare's CDN link below, matching the approved prototype exactly.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://unpanned.com"),
  title: {
    default: "Unpanned — Independent Product Reviews & Buying Guides",
    template: "%s | Unpanned",
  },
  description:
    "Cut through product hype with independent reviews, comparisons, and practical buying guides for Home, Kitchen, and Tech products.",
  alternates: { canonical: "/" },
  openGraph: {
    siteName: "Unpanned",
    type: "website",
    title: "Unpanned — Independent Product Reviews & Buying Guides",
    description:
      "Cut through product hype with independent reviews, comparisons, and practical buying guides for Home, Kitchen, and Tech products.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Unpanned — Independent Product Reviews & Buying Guides",
    description:
      "Cut through product hype with independent reviews, comparisons, and practical buying guides for Home, Kitchen, and Tech products.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@600,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">
        <JsonLd data={organizationSchema()} />
        <JsonLd data={websiteSchema()} />
        <Header />
        <div className="mx-auto max-w-[1180px] px-7 pt-4">
          <AdSlotHeader />
        </div>
        {children}
        <div className="mx-auto max-w-[1180px] px-7">
          <AdSlotFooter />
        </div>
        <Footer />
      </body>
    </html>
  );
}
