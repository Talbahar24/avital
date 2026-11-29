"use client";

import { useState } from "react";
import { resolveProductImages } from "@/lib/product-media";

export function ProductGallery({ images, name }: { images: { path: string; alt: string; isPrimary?: boolean }[]; name: string }) {
  const resolved = resolveProductImages(
    images.map((img, i) => ({ path: img.path, alt: img.alt, isPrimary: img.isPrimary ?? i === 0 })),
  );
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const current = resolved[index] ?? resolved[0];
  if (!current) return null;

  return (
    <div>
      <button className="gallery-main" type="button" onClick={() => setZoom(true)} aria-label="הגדלת התמונה">
        <img src={current.path} alt={current.alt || name} />
      </button>
      {resolved.length > 1 ? (
        <div className="thumbs">
          {resolved.map((image, i) => (
            <button key={image.path + i} type="button" className={i === index ? "active" : ""} onClick={() => setIndex(i)}>
              <img src={image.path} alt={image.alt || `${name} ${i + 1}`} />
            </button>
          ))}
        </div>
      ) : null}
      {zoom ? (
        <div className="lightbox" role="dialog" aria-label="תמונה מוגדלת" onClick={() => setZoom(false)}>
          <img src={current.path} alt={current.alt || name} />
        </div>
      ) : null}
    </div>
  );
}
