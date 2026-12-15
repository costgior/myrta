"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Heart, Package, UserRound } from "lucide-react";
import type { Order } from "@/lib/types";
import { readStorage, STORAGE_KEYS } from "@/lib/storage";
import { OrderSummary } from "./order-summary";
import { useStore } from "@/components/providers/store-provider";
import { caps } from "@/lib/format";

export function AccountView() {
  const { wishlist } = useStore();
  const [orders, setOrders] = useState<Order[] | null>(null);
  useEffect(() => setOrders(readStorage<Order[]>(STORAGE_KEYS.orders, [])), []);

  return (
    <div className="container-x grid gap-12 lg:grid-cols-[320px_1fr]">
      <aside className="space-y-4">
        <div className="bg-ivory p-6">
          <UserRound className="size-6" strokeWidth={1.2} />
          <p className="mt-4 font-display text-2xl">Λογαριασμοί πελατών</p>
          <p className="mt-2 text-[14px] leading-relaxed text-charcoal">
            Η σύνδεση με λογαριασμό θα είναι διαθέσιμη σύντομα. Μέχρι τότε μπορείτε να ψωνίζετε ως επισκέπτης· οι
            δοκιμαστικές παραγγελίες και η λίστα επιθυμιών αποθηκεύονται σε αυτή τη συσκευή.
          </p>
        </div>
        <Link href="/wishlist" className="flex items-center justify-between border border-sand p-5 transition-colors hover:border-ink">
          <span className="flex items-center gap-3 text-[14px]"><Heart className="size-4" strokeWidth={1.4} /> Λίστα επιθυμιών</span>
          <span className="text-[13px] text-muted">{wishlist.length}</span>
        </Link>
        <Link href="/contact" className="flex items-center gap-3 border border-sand p-5 text-[14px] transition-colors hover:border-ink">
          Χρειάζεστε βοήθεια; Επικοινωνήστε μαζί μας
        </Link>
      </aside>

      <section aria-labelledby="orders-title">
        <h2 id="orders-title" className="flex items-center gap-3 font-display text-3xl font-light"><Package className="size-6" strokeWidth={1.2} /> Οι παραγγελίες μου</h2>
        {orders === null ? (
          <div className="mt-6 h-40 animate-pulse bg-sand" />
        ) : orders.length === 0 ? (
          <div className="mt-6 border border-dashed border-stone p-10 text-center">
            <p className="text-[15px]">Δεν υπάρχουν ακόμη παραγγελίες σε αυτή τη συσκευή.</p>
            <Link href="/shop" className="btn btn-primary mt-6">{caps("Ξεκινήστε τις αγορές")}</Link>
          </div>
        ) : (
          <ul className="mt-6 space-y-6">
            {orders.map((o) => <li key={o.number}><OrderSummary order={o} /></li>)}
          </ul>
        )}
      </section>
    </div>
  );
}
