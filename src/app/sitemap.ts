import type { MetadataRoute } from "next";

import { CANONICAL_URL, IS_INDEXABLE, VERIFIED_ON_ISO } from "@/lib/site";

// Generated once at build time for the static export.
export const dynamic = "force-static";

/** Demo builds list nothing: a noindexed URL does not belong in a sitemap. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!IS_INDEXABLE) return [];
  return [
    {
      url: CANONICAL_URL,
      lastModified: VERIFIED_ON_ISO,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
