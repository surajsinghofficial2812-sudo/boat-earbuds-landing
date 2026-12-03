import type { Metadata } from "next";

import { BudgetTiers } from "@/components/BudgetTiers";
import { ChooseGuide } from "@/components/ChooseGuide";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { buildJsonLd, serializeJsonLd } from "@/lib/schema";
import { CANONICAL_URL, IS_INDEXABLE, SEO_DESCRIPTION, SEO_TITLE } from "@/lib/site";

export const metadata: Metadata = {
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  // Absolute, so the GitHub Pages base path (/<repo>) is kept.
  alternates: { canonical: CANONICAL_URL },
  robots: IS_INDEXABLE
    ? {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
      }
    : { index: false, follow: false, googleBot: { index: false, follow: false } },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: CANONICAL_URL,
    siteName: "boAt earbuds guide (student concept)",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
  },
  formatDetection: { telephone: false },
};

export default function BestBoatEarbudsPage() {
  const jsonLd = buildJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <BudgetTiers />
        <ChooseGuide />
        <Faq />
        <CtaBand />
      </main>
      <SiteFooter />
    </>
  );
}
