"use client";

import { useState } from "react";

/* Product gallery — large image on a cream tile (mix-blend-multiply hides
   the white photo background) with a thumbnail rail. Hover/click to switch. */
export function Gallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);

  return (
    <div className="lg:sticky lg:top-28">
      <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[28px] border border-grounds-line/60 bg-gradient-to-b from-[#f4e7d3] to-[#e3d2b6]">
        <img
          key={active}
          src={images[active]}
          alt={`${name} — view ${active + 1}`}
          className="h-[88%] w-auto object-contain mix-blend-multiply drop-shadow-[0_22px_28px_rgba(70,40,15,0.22)]"
        />
      </div>

      {images.length > 1 && (
        <div className="mt-4 grid grid-cols-4 gap-3">
          {images.map((src, i) => (
            <button
              key={src}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              aria-label={`View ${i + 1}`}
              className={`relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl border bg-gradient-to-b from-[#f4e7d3] to-[#e3d2b6] transition-all ${
                active === i
                  ? "border-brass ring-1 ring-brass"
                  : "border-grounds-line/60 hover:border-brass/60"
              }`}
            >
              <img
                src={src}
                alt=""
                className="h-[82%] w-auto object-contain mix-blend-multiply"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
