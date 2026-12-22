import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Emits .next/standalone (a minimal server.js + only the node_modules it needs) for a small Docker image.
  output: "standalone",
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
