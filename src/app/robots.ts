import type { MetadataRoute } from "next";

import { IS_INDEXABLE, SITE_URL } from "@/lib/site";

// Generated once at build time for the static export.
export const dynamic = "force-static";

/**
 * Crawling stays allowed in the demo on purpose: a crawler must be able to
 * fetch the page to see its `noindex` directive. Blocking it here would let the
 * URL be indexed from links without the noindex ever being read.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(IS_INDEXABLE ? { sitemap: `${SITE_URL}/sitemap.xml` } : {}),
  };
}
