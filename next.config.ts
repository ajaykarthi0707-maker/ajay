import type { NextConfig } from "next";
import { widths as blobImageWidths } from "./assets/images/images.json";

const nextConfig: NextConfig = {
  // Emits .next/standalone (a minimal server.js + only the node_modules it needs) for a small Docker image.
  output: "standalone",
  // Photos come from Azure Blob Storage (Azurite locally), pre-resized by
  // `npm run images:upload`. The custom loader points next/image at those
  // variants, so these sizes must match the widths in images.json.
  images: {
    loader: "custom",
    loaderFile: "./lib/blob-image-loader.ts",
    deviceSizes: blobImageWidths.filter((w) => w >= 640),
    imageSizes: blobImageWidths.filter((w) => w < 640),
  },
  cacheComponents: true,
  partialPrefetching: true,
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
