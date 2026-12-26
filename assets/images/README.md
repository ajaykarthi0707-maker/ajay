# Portfolio images

The website's photos are stored in Azure Blob Storage. Locally that is
**Azurite**, the Azure Storage emulator, which runs in Docker
(`portfolio-azurite`, see `docker-compose.yml`).

This folder holds the original photos. `images.json` lists each one with
its blob name, alt text, crop position and source.

## How it works

1. `npm run images:upload` reads `images.json`. It resizes every photo to
   WebP at each width in `widths` (384, 640, 1080 and 1920 px). It then
   uploads them to the `portfolio-images` container as
   `<name>-<width>.webp`.
2. The container allows anonymous **read** of individual blobs. It does
   not allow listing or writing. For example:
   `http://127.0.0.1:10000/devstoreaccount1/portfolio-images/hero-ai-1080.webp`
3. The site uses `next/image` with a custom loader,
   `lib/blob-image-loader.ts`. The browser picks the right width and loads
   it straight from Blob Storage. The storage connection string is only
   used by the upload script and never reaches the browser.
4. If Blob Storage is unreachable, the project cards show their original
   CSS illustrations, and the hero and About photos are left out.

## Commands (PowerShell, from `D:\next js\my-project`)

```powershell
docker compose up -d azurite   # start Azurite (data in volume portfolio-azurite-data)
npm run images:upload          # create the container and upload/refresh all images
docker compose ps              # check portfolio-postgres and portfolio-azurite
```

`images:upload` can be re-run safely: it overwrites the same blob names.

To add or replace a photo:
1. Put the file here.
2. Add or edit its entry in `images.json`.
3. Run `npm run images:upload`.
4. Use it in the page with `portfolioImage("<name>")` from `lib/images.ts`.

## Settings

Both settings are optional. Set them in `.env.local` only when not using the
local Azurite defaults:

| Variable | Default | Used by |
|---|---|---|
| `AZURE_STORAGE_CONNECTION_STRING` | `UseDevelopmentStorage=true` (Azurite) | upload script only |
| `AZURE_BLOB_PUBLIC_URL` | `http://127.0.0.1:10000/devstoreaccount1` | website (public read URL) |

## Credits

All photos are from [Unsplash](https://unsplash.com) and used under the
[Unsplash License](https://unsplash.com/license): free to use, including
commercially, with no attribution required. The `source` field in
`images.json` links each original.

The photographers' names aren't recorded. unsplash.com blocks automated page
requests, so they couldn't be looked up when the photos were downloaded.
