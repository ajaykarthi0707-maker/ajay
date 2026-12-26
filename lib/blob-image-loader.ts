"use client";

import type { ImageLoaderProps } from "next/image";

// next/image asks for one of the widths in next.config.ts (images.deviceSizes
// + images.imageSizes), which match the variants `npm run images:upload`
// creates, so the browser loads e.g. ".../hero-ai-1080.webp" straight from
// Blob Storage.
export default function blobImageLoader({ src, width }: ImageLoaderProps) {
  return `${src}-${width}.webp`;
}
