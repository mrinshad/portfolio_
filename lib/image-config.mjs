// Shared by the build-time optimiser (scripts/optimize-images.mjs) and the
// next/image loader (lib/image-loader.ts). Keep these in sync with
// images.deviceSizes + images.imageSizes in next.config.ts (they're imported there).
export const IMAGE_WIDTHS = [256, 384, 640, 828, 1080, 1600, 2048, 2560];
export const IMAGE_QUALITY = 74;
export const OUT_DIR = "_img"; // under /public, generated, git-ignored
