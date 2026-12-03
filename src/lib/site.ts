/**
 * Site-wide constants.
 *
 * Indexing is controlled by environment so the demo can never compete with
 * boat-lifestyle.com in search:
 *   - Default (demo):  noindex, nofollow, empty sitemap, self-referencing canonical.
 *   - SITE_INDEXABLE=true + NEXT_PUBLIC_SITE_URL=https://www.boat-lifestyle.com
 *     is the intended production configuration.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

export const IS_INDEXABLE = process.env.SITE_INDEXABLE === "true";

/** Trailing slash matches the static export (best-boat-earbuds/index.html). */
export const PAGE_PATH = "/best-boat-earbuds/";
export const CANONICAL_URL = `${SITE_URL}${PAGE_PATH}`;

/** Date every price and spec on the page was checked on boat-lifestyle.com. */
export const VERIFIED_ON_ISO = "2026-12-03";
export const VERIFIED_ON_LABEL = "3 December 2026";
export const VERIFIED_ON_SHORT = "3 Dec 2026";

export const SEO_TITLE = "Best boAt Earbuds 2026: Top Picks Under ₹1,000 to ₹2,500";
export const SEO_DESCRIPTION =
  "Compare 6 of the best boAt earbuds by budget, from the ₹999 Airdopes 311 PRO to 48dB ANC. Battery, ANC and mic specs, prices checked 3 Dec 2026.";

export const BOAT_HOME = "https://www.boat-lifestyle.com";
export const BOAT_TWS_COLLECTION =
  "https://www.boat-lifestyle.com/collections/true-wireless-earbuds";
