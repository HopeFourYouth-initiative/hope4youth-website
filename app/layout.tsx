import type { Metadata, Viewport } from "next";
import { Fraunces, Hanken_Grotesk, DM_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/content/site";
import { asset } from "@/lib/utils";

// Fonts are downloaded at build time and served from the site itself (no external requests).
const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "opsz"],
  variable: "--font-fraunces",
  display: "swap",
});
const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});
const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

// Social preview image (1200 x 630), built from the official badge and brand colours.
// Relative on purpose: resolved against metadataBase, which already includes any sub-path.
const ogImage = { url: "og.png", width: 1200, height: 630, alt: "Hope4Youth initiative logo" };

export const metadata: Metadata = {
  metadataBase: new URL(site.url + "/"),
  title: {
    default: "Hope4Youth — Bridging the gap between awareness and meaningful support",
    template: "%s — Hope4Youth",
  },
  description: site.description,
  applicationName: "Hope4Youth",
  manifest: asset("/manifest.webmanifest"),
  openGraph: {
    title: "Hope4Youth",
    description: site.description,
    siteName: "Hope4Youth",
    type: "website",
    locale: "en_US",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hope4Youth",
    description: site.description,
    images: [ogImage.url],
  },
};

export const viewport: Viewport = {
  themeColor: "#fffdf9",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${hanken.variable} ${dmMono.variable}`}>
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
