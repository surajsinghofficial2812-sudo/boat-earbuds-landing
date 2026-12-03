/**
 * Every value below was read from the product's own page on
 * boat-lifestyle.com (spec table, product title, FAQs and description)
 * and from the store's public product feed on 3 December 2026.
 * Nothing is estimated. Where boAt does not publish a value, the field is
 * null and the UI says "Not listed".
 */

export type TierId = "under-1000" | "under-1500" | "under-2000" | "above-2000";

export type Product = {
  id: string;
  name: string;
  /** Name without the "boAt" prefix, for tight spaces. */
  shortName: string;
  url: string;
  /** boAt CDN image used in structured data. */
  sourceImageUrl: string;
  sku: string;
  price: number;
  mrp: number;
  priceNote?: string;
  tier: TierId;
  bestFor: string;
  summary: string;
  /** Total playback including charging-case top-ups, in hours. */
  playbackHours: number;
  /** Rated active noise cancellation in dB, or null if the product has no ANC. */
  ancDb: number | null;
  ancType: "Hybrid ANC" | "ANC" | null;
  mics: number;
  micTech: string;
  micNote?: string;
  drivers: string;
  /** Driver size in mm, for sorting; null when boAt lists no size. */
  driverMm: number | null;
  bluetooth: string | null;
  water: string;
  /** BEAST™ Mode latency in milliseconds. */
  latencyMs: number;
  /** ASAP™ Charge claim, e.g. "10 min = 150 min". */
  fastCharge: string | null;
  hiRes: boolean;
  extras: string[];
  colours: string[];
  /** Path under /public; the image loader picks the WebP width. */
  image: string;
  imageAlt: string;
};

export const products: Product[] = [
  {
    id: "airdopes-311-pro",
    name: "boAt Airdopes 311 PRO",
    shortName: "Airdopes 311 PRO",
    url: "https://www.boat-lifestyle.com/products/airdopes-311-pro-wireless-earbuds",
    sourceImageUrl:
      "https://cdn.shopify.com/s/files/1/0057/8938/4802/files/Artboard1_3b27e703-000f-4f72-aa1f-b81f561b49e9.png?v=1716613746",
    sku: "8905650073645",
    price: 999,
    mrp: 4990,
    tier: "under-1000",
    bestFor: "Best value under ₹1,000",
    summary:
      "A ₹999 all-rounder with up to 50 hours of total playback, dual ENx™ calling mics and a transparent-lid charging case.",
    playbackHours: 50,
    ancDb: null,
    ancType: null,
    mics: 2,
    micTech: "ENx™",
    drivers: "10mm",
    driverMm: 10,
    bluetooth: "v5.3",
    water: "IPX4",
    latencyMs: 50,
    fastCharge: "10 min = 150 min",
    hiRes: false,
    extras: ["Transparent minimalist case", "Charging time: 1.5 h earbuds, 1 h case"],
    colours: ["Active Black", "Space Grey", "Lavender Rush", "Dusk Blue"],
    image: "/img/airdopes-311-pro.webp",
    imageAlt:
      "boAt Airdopes 311 PRO wireless earbuds in Active Black beside their charging case with a transparent lid",
  },
  {
    id: "airdopes-131-gen-2",
    name: "boAt Airdopes 131 Gen 2",
    shortName: "Airdopes 131 Gen 2",
    url: "https://www.boat-lifestyle.com/products/airdopes-131-gen-2-true-wireless-earbuds",
    sourceImageUrl:
      "https://cdn.shopify.com/s/files/1/0057/8938/4802/files/Artboard1_c7777dc1-ca0d-4be1-a2f7-1925a62e8003.jpg?v=1755959888",
    sku: "8905650117165",
    price: 999,
    mrp: 2990,
    tier: "under-1000",
    bestFor: "Longest battery under ₹1,000",
    summary:
      "The longest-lasting pick on this page: up to 70 hours of total playback, 13mm drivers and a 10-minute top-up that gives 300 minutes of play.",
    playbackHours: 70,
    ancDb: null,
    ancType: null,
    mics: 2,
    micTech: "ENx™",
    drivers: "13mm",
    driverMm: 13,
    bluetooth: "v5.4",
    water: "IPX4",
    latencyMs: 45,
    fastCharge: "10 min = 300 min",
    hiRes: false,
    extras: ["IWP™ instant pairing when the lid opens"],
    colours: ["Carbon Black", "Cream White", "Ice Blue"],
    image: "/img/airdopes-131-gen-2.webp",
    imageAlt:
      "boAt Airdopes 131 Gen 2 true wireless earbuds in Carbon Black with their open charging case",
  },
  {
    id: "airdopes-plus-spark-anc",
    name: "boAt Airdopes Plus Spark ANC",
    shortName: "Airdopes Plus Spark ANC",
    url: "https://www.boat-lifestyle.com/products/boat-airdopes-plus-spark-anc",
    sourceImageUrl:
      "https://cdn.shopify.com/s/files/1/0057/8938/4802/files/463.png?v=1792407306",
    sku: "8905650132656",
    price: 1399,
    mrp: 4990,
    priceNote:
      "₹1,399 in Onyx Black and Pearl White. Crimson Red is listed at ₹1,599 and was out of stock on 3 Dec 2026.",
    tier: "under-1500",
    bestFor: "ANC under ₹1,500",
    summary:
      "The lowest-priced ANC pick on this page: up to 35dB active noise cancellation, 55 hours of total playback and four AI-ENx™ mics.",
    playbackHours: 55,
    ancDb: 35,
    ancType: "ANC",
    mics: 4,
    micTech: "AI-ENx™",
    drivers: "13mm",
    driverMm: 13,
    bluetooth: "v6.0",
    water: "IPX4",
    latencyMs: 55,
    fastCharge: "10 min = 150 min",
    hiRes: false,
    extras: ["Multipoint connectivity", "boAt Spatial Audio"],
    colours: ["Onyx Black", "Pearl White"],
    image: "/img/airdopes-plus-spark-anc.webp",
    imageAlt:
      "boAt Airdopes Plus Spark ANC earbuds in Onyx Black with a black and gold charging case",
  },
  {
    id: "airdopes-423-anc",
    name: "boAt Airdopes 423 ANC",
    shortName: "Airdopes 423 ANC",
    url: "https://www.boat-lifestyle.com/products/boat-airdopes-423-anc",
    sourceImageUrl:
      "https://cdn.shopify.com/s/files/1/0057/8938/4802/files/Frame2147234686.png?v=1793706128",
    sku: "8905650133783",
    price: 1599,
    mrp: 4599,
    tier: "under-2000",
    bestFor: "Slim ANC under ₹2,000",
    summary:
      "What boAt calls its slimmest earbuds: up to 35dB ANC, 50 hours of total playback, four AI-ENx™ mics and IPX5 sweat resistance.",
    playbackHours: 50,
    ancDb: 35,
    ancType: "ANC",
    mics: 4,
    micTech: "AI-ENx™",
    drivers: "12mm",
    driverMm: 12,
    bluetooth: "v6.0",
    water: "IPX5",
    latencyMs: 50,
    fastCharge: "10 min = 150 min",
    hiRes: false,
    extras: ["Multipoint connectivity", "boAt Spatial Audio", "boAt Hearables app"],
    colours: ["Black Storm", "Rose Cloud", "Gold Dust"],
    image: "/img/airdopes-423-anc.webp",
    imageAlt:
      "boAt Airdopes 423 ANC earbuds in Black Storm next to their slim speckled charging case",
  },
  {
    id: "airdopes-prime-702-anc",
    name: "boAt Airdopes Prime 702 ANC",
    shortName: "Airdopes Prime 702 ANC",
    url: "https://www.boat-lifestyle.com/products/boat-airdopes-prime-702-anc",
    sourceImageUrl:
      "https://cdn.shopify.com/s/files/1/0057/8938/4802/files/1_50445a70-f39a-4c0f-a517-5ed995744445.png?v=1793087077",
    sku: "8905650134926",
    price: 2099,
    mrp: 5990,
    priceNote: "₹2,099 for the standard versions. Crest AI versions are listed at ₹2,599.",
    tier: "above-2000",
    bestFor: "Strongest ANC on this page",
    summary:
      "Up to 48dB hybrid ANC with 50 hours of total playback, 12mm drivers, IPX5 resistance and boAt Spatial Audio.",
    playbackHours: 50,
    ancDb: 48,
    ancType: "Hybrid ANC",
    mics: 6,
    micTech: "AI-ENx™",
    micNote: "Mic count shown in boAt's product images; the spec table does not list it.",
    drivers: "12mm",
    driverMm: 12,
    bluetooth: "v6.0",
    water: "IPX5",
    latencyMs: 50,
    fastCharge: "10 min = 150 min",
    hiRes: false,
    extras: ["boAt Spatial Audio", "boAt Hearables app"],
    colours: ["Cosmic Black", "Gold"],
    image: "/img/airdopes-prime-702-anc.webp",
    imageAlt:
      "boAt Airdopes Prime 702 ANC earbuds in Cosmic Black with their rounded open charging case",
  },
  {
    id: "nirvana-x-tws",
    name: "boAt Nirvana X TWS",
    shortName: "Nirvana X TWS",
    url: "https://www.boat-lifestyle.com/products/nirvana-x-wireless-earbuds",
    sourceImageUrl:
      "https://cdn.shopify.com/s/files/1/0057/8938/4802/files/Airdopes_800_Packaging.17.png?v=1737969938",
    sku: "8905650091144",
    price: 2449,
    mrp: 8990,
    tier: "above-2000",
    bestFor: "Most detailed sound",
    summary:
      "Knowles dual drivers with Hi-Res Audio over LDAC, Adaptive EQ by Mimi and in-ear detection. boAt lists no ANC on this model.",
    playbackHours: 40,
    ancDb: null,
    ancType: null,
    mics: 4,
    micTech: "ENx™",
    drivers: "Knowles dual drivers",
    driverMm: null,
    bluetooth: null,
    water: "IPX5",
    latencyMs: 60,
    fastCharge: null,
    hiRes: true,
    extras: ["LDAC Hi-Res Audio", "Multipoint connectivity", "In-ear detection", "Adaptive EQ by Mimi"],
    colours: ["Mist Blue", "Smoky Amethyst", "Cosmic Onyx", "Galactic Red"],
    image: "/img/nirvana-x-tws.webp",
    imageAlt:
      "boAt Nirvana X TWS earbuds in Cosmic Onyx resting against their graphite Nirvana charging case",
  },
];

export const productById = Object.fromEntries(products.map((p) => [p.id, p])) as Record<
  string,
  Product
>;

export type Tier = {
  id: TierId;
  index: string;
  label: string;
  ceiling: string;
  heading: string;
  blurb: string;
};

export const tiers: Tier[] = [
  {
    id: "under-1000",
    index: "01",
    label: "Under ₹1,000",
    ceiling: "₹999",
    heading: "Best boAt earbuds under ₹1,000",
    blurb:
      "Both picks cost ₹999. Choose the Airdopes 311 PRO for its design, or the Airdopes 131 Gen 2 for the longest battery. Neither has active noise cancellation.",
  },
  {
    id: "under-1500",
    index: "02",
    label: "Under ₹1,500",
    ceiling: "₹1,399",
    heading: "Best boAt earbuds under ₹1,500 with ANC",
    blurb:
      "₹400 more than the entry picks buys up to 35dB active noise cancellation, four mics and multipoint pairing.",
  },
  {
    id: "under-2000",
    index: "03",
    label: "Under ₹2,000",
    ceiling: "₹1,599",
    heading: "Best boAt earbuds under ₹2,000",
    blurb:
      "The Airdopes 423 ANC keeps the 35dB ANC rating and adds IPX5 sweat resistance in boAt's slimmest case.",
  },
  {
    id: "above-2000",
    index: "04",
    label: "₹2,000 and up",
    ceiling: "₹2,449",
    heading: "Worth the stretch: boAt earbuds above ₹2,000",
    blurb:
      "Spend ₹2,099 to ₹2,449 for the strongest noise cancellation here, or for Hi-Res LDAC sound.",
  },
];

/** Products shown in the hero price rail, cheapest first. */
export const productsByPrice = [...products].sort((a, b) => a.price - b.price);
