/**
 * Custom next/image loader for the static export (GitHub Pages has no image
 * server). Every image in /public/img ships as pre-generated WebP files at the
 * widths below; this maps the width next/image asks for to the smallest file
 * that covers it, and adds the GitHub Pages base path.
 *
 *   src "/img/airdopes-311-pro.webp", width 640 -> "<base>/img/airdopes-311-pro-640.webp"
 */
export const IMAGE_WIDTHS = [160, 384, 640, 960, 1200] as const;

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function imageLoader({ src, width }: { src: string; width: number }): string {
  const variant = IMAGE_WIDTHS.find((w) => w >= width) ?? IMAGE_WIDTHS[IMAGE_WIDTHS.length - 1];
  return `${BASE_PATH}${src.replace(/\.webp$/, "")}-${variant}.webp`;
}
