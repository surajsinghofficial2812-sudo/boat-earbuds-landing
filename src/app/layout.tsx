import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

import { SITE_URL } from "@/lib/site";

// Archivo is a variable grotesk with a width axis: condensed for prices and
// headlines, normal width for reading. One family keeps the page coherent.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

// Monospace for spec labels and verification stamps.
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
  // Labels are never the largest paint; let them load after the headline font.
  preload: false,
});

/*
 * The ₹ sign lives in the latin-ext subsets (~90 KB for Archivo). These
 * ~2 KB files hold only U+20B9, cut from the same Google Fonts families,
 * so prices keep their typeface without downloading latin-ext.
 * They sit first in the font stack; unicode-range limits them to ₹.
 */
const rupeeSans = localFont({
  src: "../assets/fonts/archivo-rupee.woff2",
  variable: "--font-rupee-sans",
  weight: "100 900",
  display: "swap",
  adjustFontFallback: false,
  declarations: [
    { prop: "unicode-range", value: "U+20B9" },
    { prop: "font-stretch", value: "62% 125%" },
  ],
});

const rupeeMono = localFont({
  src: [
    { path: "../assets/fonts/plex-mono-400-rupee.woff2", weight: "400" },
    { path: "../assets/fonts/plex-mono-500-rupee.woff2", weight: "500" },
  ],
  variable: "--font-rupee-mono",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+20B9" }],
});

export const metadata: Metadata = {
  // Origin only: Next.js adds the GitHub Pages basePath to file-based metadata
  // (Open Graph image, icon) itself, so including it here would double it.
  metadataBase: new URL(new URL(SITE_URL).origin),
};

export const viewport: Viewport = {
  themeColor: "#f2f0ea",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${archivo.variable} ${plexMono.variable} ${rupeeSans.variable} ${rupeeMono.variable}`}
    >
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
