// Resizes the photos in assets/images and uploads them to Azure Blob Storage
// (Azurite locally). Run with `npm run images:upload`; safe to re-run.
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { BlobServiceClient } from "@azure/storage-blob";

const imagesDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "assets", "images");
const manifest = JSON.parse(await readFile(path.join(imagesDir, "images.json"), "utf8"));

// The connection string stays here (server-side tooling). The website only
// ever sees the public blob URLs.
const connectionString =
  process.env.AZURE_STORAGE_CONNECTION_STRING || "UseDevelopmentStorage=true";

try {
  const service = BlobServiceClient.fromConnectionString(connectionString);
  const container = service.getContainerClient(manifest.container);

  await container.createIfNotExists();
  // "blob": anyone can read a blob by its URL, but nobody can list or write.
  await container.setAccessPolicy("blob");

  let uploaded = 0;
  for (const image of manifest.images) {
    const original = await readFile(path.join(imagesDir, image.file));

    for (const width of manifest.widths) {
      const webp = await sharp(original)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 78 })
        .toBuffer();

      await container.getBlockBlobClient(`${image.name}-${width}.webp`).uploadData(webp, {
        blobHTTPHeaders: {
          blobContentType: "image/webp",
          blobCacheControl: "public, max-age=86400",
        },
      });
      uploaded++;
    }

    console.log(`uploaded ${image.name}: ${container.url}/${image.name}-{${manifest.widths.join(",")}}.webp`);
  }

  console.log(`Done: ${uploaded} blobs in container "${manifest.container}".`);
} catch (error) {
  const code = error?.code ?? error?.cause?.code ?? "";
  console.error(`Upload failed${code ? ` (${code})` : ""}: ${error?.message ?? error}`);
  if (/ECONNREFUSED|ECONNRESET/.test(String(code) + String(error?.message))) {
    console.error("Is Azurite running? Start it with: docker compose up -d azurite");
  }
  process.exitCode = 1;
}
