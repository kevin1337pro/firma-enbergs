import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { locations, serviceOptions, siteUrl } from "@/data/site-content";

import "./globals.css";
import "./interior.css";

const displayFont = localFont({
  src: [
    { path: "./fonts/barlow-condensed-600.woff2", weight: "600" },
    { path: "./fonts/barlow-condensed-700.woff2", weight: "700" },
    { path: "./fonts/barlow-condensed-800.woff2", weight: "800" },
  ],
  variable: "--font-display",
  display: "swap",
});
const bodyFont = localFont({
  src: "./fonts/ibm-plex-sans.woff2",
  weight: "400 600",
  variable: "--font-body",
  display: "swap",
});

const accentFont = localFont({
  src: "./fonts/instrument-serif-italic.woff2",
  weight: "400",
  style: "italic",
  variable: "--font-accent",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Baumdienst Enbergs | Baumpflege und Spezialfällung im Ruhrgebiet", template: `%s | ${locations[0].company}` },
  description: "Baumpflege, Baumfällung und Spezialtechnik aus Bottrop-Kirchhellen und Castrop-Rauxel. Sprechen Sie mit uns über Ihren Baum und vereinbaren Sie eine Besichtigung.",
  icons: { icon: "/favicon.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de">
      <body className={`${displayFont.variable} ${bodyFont.variable} ${accentFont.variable}`}>
        <a className="skip-link" href="#inhalt">Zum Inhalt</a>
        <SiteHeader services={serviceOptions} />
        <main id="inhalt" className="woodcut-corner" tabIndex={-1}>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
