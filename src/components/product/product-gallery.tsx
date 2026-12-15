"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { ImageAsset } from "@/lib/types";
import { cn } from "@/lib/cn";

/**
 * Mobile: swipeable full-width carousel with dots.
 * Desktop: vertical thumbnails + large image (click thumbnail to switch),
 * followed by remaining images stacked for an editorial scroll.
 */
export function ProductGallery({ images, name }: { images: ImageAsset[]; name: string }) {
  const [active, setActive] = useState(0);
  const trackRef = useRef<HTMLUListElement>(null);

  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const i = Math.round(el.scrollLeft / el.clientWidth);
    if (i !== active) setActive(i);
  };
  const goTo = (i: number) => {
    setActive(i);
    const el = trackRef.current;
    if (el) el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  };

  return (
    <div>
      {/* Mobile / tablet carousel */}
      <div className="relative lg:hidden">
        <ul ref={trackRef} onScroll={onScroll} className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto" aria-label={`Φωτογραφίες: ${name}`}>
          {images.map((img, i) => (
            <li key={img.src} className="relative aspect-[3/4] w-full shrink-0 snap-center bg-sand">
              <Image src={img.src} alt={img.alt} fill priority={i === 0} sizes="100vw" className="object-cover" />
            </li>
          ))}
        </ul>
        {images.length > 1 && (
          <div className="absolute inset-x-0 bottom-4 flex justify-center gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Φωτογραφία ${i + 1} από ${images.length}`}
                aria-current={i === active}
                className={cn("h-[3px] transition-all", i === active ? "w-6 bg-ink" : "w-3 bg-ink/30")}
              />
            ))}
          </div>
        )}
      </div>

      {/* Desktop */}
      <div className="hidden gap-3 lg:grid lg:grid-cols-[72px_1fr]">
        <ul className="sticky top-28 flex h-fit flex-col gap-2">
          {images.map((img, i) => (
            <li key={img.src}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Προβολή φωτογραφίας ${i + 1}`}
                aria-current={i === active}
                className={cn("relative block aspect-[3/4] w-full overflow-hidden bg-sand transition-opacity", i === active ? "opacity-100 ring-1 ring-ink" : "opacity-60 hover:opacity-100")}
              >
                <Image src={img.src} alt="" fill sizes="72px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
        <div className="relative aspect-[3/4] overflow-hidden bg-sand">
          <Image key={images[active].src} src={images[active].src} alt={images[active].alt} fill priority sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover animate-fade-in" />
        </div>
      </div>
    </div>
  );
}
