import "server-only";
import manifest from "@/assets/images/images.json";

// Public (read-only) Blob Storage endpoint. Defaults to the local Azurite
// emulator; no account key is needed or used here.
const accountUrl = (
  process.env.AZURE_BLOB_PUBLIC_URL ?? "http://127.0.0.1:10000/devstoreaccount1"
).replace(/\/+$/, "");

export type PortfolioImage = {
  /** Blob URL without the "-<width>.webp" suffix; see lib/blob-image-loader.ts */
  src: string;
  alt: string;
  /** CSS object-position used when the photo is cropped */
  position: string;
};

export function portfolioImage(name: string): PortfolioImage {
  const image = manifest.images.find((i) => i.name === name);
  if (!image) throw new Error(`Unknown portfolio image "${name}" (see assets/images/images.json)`);

  return {
    src: `${accountUrl}/${manifest.container}/${image.name}`,
    alt: image.alt,
    position: image.position,
  };
}
