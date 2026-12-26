"use client";

import Image from "next/image";
import { useState } from "react";
import type { PortfolioImage } from "@/lib/images";

type Props = PortfolioImage & {
  sizes: string;
  preload?: boolean;
  /** Optional wrapper class; the wrapper is removed too if the image fails. */
  frame?: string;
};

// A photo from Blob Storage that fills its (position: relative) parent.
// If Blob Storage is unreachable it renders nothing, so the page falls back
// to what was there before (e.g. the CSS illustrations on project cards).
export default function BlobImage({ src, alt, position, sizes, preload, frame }: Props) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;

  const image = (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      preload={preload}
      style={{ objectFit: "cover", objectPosition: position }}
      onError={() => setFailed(true)}
    />
  );

  return frame ? <div className={frame}>{image}</div> : image;
}
