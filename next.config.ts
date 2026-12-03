import type { NextConfig } from "next";

/**
 * Static export for GitHub Pages.
 * - NEXT_PUBLIC_BASE_PATH is set by the deploy workflow to "/<repo-name>"
 *   (empty for a <user>.github.io repo or local runs).
 * - Pages serves files only, so there is no image server, no redirects and no
 *   custom headers: images are pre-generated WebP (see src/lib/image-loader.ts),
 *   the root page forwards with a meta refresh, and noindex is a meta tag.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  ...(basePath ? { basePath } : {}),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    // Must match IMAGE_WIDTHS in the loader so every srcset entry is a real file.
    imageSizes: [160, 384],
    deviceSizes: [640, 960, 1200],
  },
};

export default nextConfig;
