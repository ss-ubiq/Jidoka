import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { MobileActionBar } from "@/components/site/MobileActionBar";
import { JsonLd } from "@/components/site/JsonLd";
import { organizationLd, websiteLd } from "@/lib/jsonld";
import { site } from "@/lib/site";

// Self-hosted at build time — no external font CDN, no paid service (§77, §78).
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono-jetbrains",
  // Small labels only; not worth delaying the headline for.
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Industrial Components India – Gears, Bearings, Belts | JIDOKA",
    template: `%s | ${site.name} India`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "industrial components supplier India",
    "mould and die components",
    "ejector pins",
    "punches",
    "button dies",
    "die springs",
    "gas springs",
    "coil springs",
    "guide pins and bushes",
    "locating pins",
    "linear bearings",
    "linear shafts",
    "linear guide rails",
    "oil free bushings",
    "aluminium profile",
    "timing belts and pulleys",
    "chain and sprockets",
    "pneumatic components",
    "automation components",
    "machine building components India",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    // Next.js resolves this against the page being rendered, so every page states its own address.
    url: "./",
    // No title or description here: Next.js then uses each page's own, so a shared link
    // shows the page it points to. The picture comes from opengraph-image.tsx.
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0d1117" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-fg"
        >
          Skip to content
        </a>
        <JsonLd data={[organizationLd(), websiteLd()]} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
