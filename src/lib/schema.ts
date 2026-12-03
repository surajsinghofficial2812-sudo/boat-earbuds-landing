import { products } from "@/data/products";
import { faqs, QUICK_ANSWER } from "@/data/content";
import {
  BOAT_HOME,
  BOAT_TWS_COLLECTION,
  CANONICAL_URL,
  SEO_DESCRIPTION,
  SEO_TITLE,
  VERIFIED_ON_ISO,
} from "@/lib/site";
import { wordCount } from "@/lib/format";

// Guardrails: fail the build rather than ship copy that breaks the brief.
const quickAnswerWords = wordCount(QUICK_ANSWER);
if (quickAnswerWords < 40 || quickAnswerWords > 60) {
  throw new Error(`Quick answer must be 40–60 words; it is ${quickAnswerWords}.`);
}
if ([...SEO_TITLE].length >= 60) {
  throw new Error(`SEO title must be under 60 characters; it is ${[...SEO_TITLE].length}.`);
}
if ([...SEO_DESCRIPTION].length >= 155) {
  throw new Error(
    `Meta description must be under 155 characters; it is ${[...SEO_DESCRIPTION].length}.`,
  );
}
if (faqs.length !== 5) {
  throw new Error(`The brief asks for exactly 5 FAQs; found ${faqs.length}.`);
}

const BRAND_ID = `${BOAT_HOME}/#brand`;
const PAGE_ID = `${CANONICAL_URL}#webpage`;
const LIST_ID = `${CANONICAL_URL}#picks`;
const FAQ_ID = `${CANONICAL_URL}#faq`;

function productNode(p: (typeof products)[number]) {
  const properties: { name: string; value: string }[] = [
    { name: "Total playback", value: `Up to ${p.playbackHours} hours` },
    {
      name: "Active noise cancellation",
      value: p.ancDb ? `Up to ${p.ancDb}dB ${p.ancType}` : "Not listed",
    },
    { name: "Microphones", value: `${p.mics} with ${p.micTech}` },
    { name: "Drivers", value: p.drivers },
    { name: "Water resistance", value: p.water },
    { name: "BEAST Mode latency", value: `${p.latencyMs}ms` },
  ];
  if (p.bluetooth) properties.push({ name: "Bluetooth", value: p.bluetooth });
  if (p.fastCharge) properties.push({ name: "ASAP Charge", value: p.fastCharge });

  return {
    "@type": "Product",
    "@id": `${CANONICAL_URL}#${p.id}`,
    name: p.name,
    sku: p.sku,
    url: p.url,
    image: p.sourceImageUrl,
    description: p.summary,
    brand: { "@id": BRAND_ID },
    category: "True wireless earbuds",
    color: p.colours.join(", "),
    additionalProperty: properties.map((prop) => ({ "@type": "PropertyValue", ...prop })),
    offers: {
      "@type": "Offer",
      url: p.url,
      price: p.price.toFixed(2),
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: "boAt", url: BOAT_HOME },
    },
  };
}

/**
 * One @graph so entities reference each other by @id:
 * Brand → WebPage → BreadcrumbList → ItemList(Product×6) → FAQPage.
 *
 * Note: Google limits FAQ rich results to authoritative government and health
 * sites, so FAQPage markup here is for machine readability, not a rich result.
 * No AggregateRating is emitted: review counts were not verified for every
 * product, and the brief forbids inventing ratings.
 */
export function buildJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Brand",
        "@id": BRAND_ID,
        name: "boAt",
        url: BOAT_HOME,
        description:
          "Indian consumer electronics brand selling earbuds, headphones, speakers and smartwatches, marketed by Imagine Marketing Limited, Mumbai.",
      },
      {
        "@type": "WebPage",
        "@id": PAGE_ID,
        url: CANONICAL_URL,
        name: SEO_TITLE,
        description: SEO_DESCRIPTION,
        inLanguage: "en-IN",
        datePublished: VERIFIED_ON_ISO,
        dateModified: VERIFIED_ON_ISO,
        about: { "@id": BRAND_ID },
        mainEntity: { "@id": LIST_ID },
        breadcrumb: { "@id": `${CANONICAL_URL}#breadcrumb` },
        abstract: QUICK_ANSWER,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${CANONICAL_URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BOAT_HOME },
          {
            "@type": "ListItem",
            position: 2,
            name: "Wireless Earbuds",
            item: BOAT_TWS_COLLECTION,
          },
          { "@type": "ListItem", position: 3, name: "Best boAt Earbuds", item: CANONICAL_URL },
        ],
      },
      {
        "@type": "ItemList",
        "@id": LIST_ID,
        name: "Best boAt earbuds by budget",
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        numberOfItems: products.length,
        itemListElement: products.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: productNode(p),
        })),
      },
      {
        "@type": "FAQPage",
        "@id": FAQ_ID,
        isPartOf: { "@id": PAGE_ID },
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };
}

/** Serialise safely for a <script> tag (escapes "<" to block tag injection). */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
