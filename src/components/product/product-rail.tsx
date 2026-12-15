"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "@/lib/types";
import { ProductCard } from "./product-card";

/** Horizontally scrolling product row with scroll-snap and arrow controls. */
export function ProductRail({ products }: { products: Product[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const scroll = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <div className="relative mt-10">
      <ul ref={ref} className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 sm:scroll-px-6 sm:px-6 lg:scroll-px-10 lg:px-10">
        {products.map((p) => (
          <li key={p.id} className="w-[68%] shrink-0 snap-start sm:w-[40%] lg:w-[calc((100%-3*0.75rem)/4.3)]">
            <ProductCard product={p} sizes="(min-width: 1024px) 24vw, (min-width: 640px) 40vw, 68vw" />
          </li>
        ))}
      </ul>
      <div className="container-x mt-6 hidden justify-end gap-2 lg:flex">
        <button type="button" onClick={() => scroll(-1)} className="grid size-11 place-items-center border border-stone transition-colors hover:border-ink" aria-label="Προηγούμενα προϊόντα">
          <ChevronLeft className="size-4" strokeWidth={1.4} />
        </button>
        <button type="button" onClick={() => scroll(1)} className="grid size-11 place-items-center border border-stone transition-colors hover:border-ink" aria-label="Επόμενα προϊόντα">
          <ChevronRight className="size-4" strokeWidth={1.4} />
        </button>
      </div>
    </div>
  );
}
