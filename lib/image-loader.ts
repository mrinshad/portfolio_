import { IMAGE_WIDTHS, OUT_DIR } from "./image-config.mjs";

/**
 * next/image loader for the static export: maps a requested width to the
 * pre-generated file from scripts/optimize-images.mjs.
 *   /assets/ventures/byten.webp @ 700w → /_img/ventures/byten-828.webp
 */
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  if (!src.startsWith("/assets/")) return src;
  const w = IMAGE_WIDTHS.find((x) => x >= width) ?? IMAGE_WIDTHS[IMAGE_WIDTHS.length - 1];
  return `/${OUT_DIR}/${src.slice("/assets/".length).replace(/\.[a-z0-9]+$/i, "")}-${w}.webp`;
}
