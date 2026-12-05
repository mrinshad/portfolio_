import type { NextConfig } from "next";
import { IMAGE_WIDTHS } from "./lib/image-config.mjs";

const nextConfig: NextConfig = {
  // Fully static site → exported to /out and served by Cloudflare Workers static assets.
  output: "export",
  images: {
    // No runtime optimiser on a static host: images are pre-generated at build
    // time (scripts/optimize-images.mjs) and picked by this loader.
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    deviceSizes: IMAGE_WIDTHS.filter((w) => w >= 640),
    imageSizes: IMAGE_WIDTHS.filter((w) => w < 640),
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
