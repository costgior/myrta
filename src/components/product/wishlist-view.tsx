"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import type { Product } from "@/lib/types";
import { useStore } from "@/components/providers/store-provider";
import { ProductCard } from "./product-card";
import { caps } from "@/lib/format";

export function WishlistView({ products }: { products: Product[] }) {
  const { wishlist, hydrated } = useStore();
  if (!hydrated) return <div className="container-x h-60" aria-busy="true" />;
  const items = wishlist.map((id) => products.find((p) => p.id === id)).filter((p): p is Product => !!p);

  if (!items.length) {
    return (
      <div className="container-x flex flex-col items-center py-16 text-center">
        <Heart className="size-10 text-taupe" strokeWidth={1} />
        <p className="mt-5 font-display text-3xl">Η λίστα σας είναι άδεια</p>
        <p className="mt-2 max-w-sm text-[14px] text-muted">Πατήστε την καρδιά σε ένα προϊόν για να το αποθηκεύσετε εδώ. Η λίστα αποθηκεύεται σε αυτή τη συσκευή.</p>
        <Link href="/shop" className="btn btn-primary mt-8">{caps("Ανακαλύψτε τη συλλογή")}</Link>
      </div>
    );
  }
  return (
    <div className="container-x">
      <p className="text-[13px] text-muted">{items.length} {items.length === 1 ? "προϊόν" : "προϊόντα"}</p>
      <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
        {items.map((p) => <li key={p.id}><ProductCard product={p} /></li>)}
      </ul>
    </div>
  );
}
