"use client";

import Link from "next/link";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { useStore } from "@/components/providers/store-provider";
import { CartLineItem } from "./cart-lines";
import { FreeShippingProgress } from "./free-shipping-progress";
import { caps, formatPrice } from "@/lib/format";
import { shippingMethods } from "@/config/site";
import { shippingCost } from "@/lib/checkout";

export function CartView() {
  const { lines, subtotal, itemCount, hydrated } = useStore();
  const courier = shippingMethods.find((m) => m.id === "courier");
  const estShipping = shippingCost(courier, subtotal);

  if (!hydrated) {
    return (
      <div className="container-x py-16" aria-busy="true">
        <div className="h-10 w-48 animate-pulse bg-sand" />
        <div className="mt-10 h-40 animate-pulse bg-sand" />
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="container-x flex flex-col items-center py-24 text-center">
        <ShoppingBag className="size-12 text-taupe" strokeWidth={1} />
        <h1 className="mt-6 font-display text-4xl font-light">Το καλάθι σας είναι άδειο</h1>
        <p className="mt-3 max-w-sm text-[15px] text-muted">Δεν έχετε προσθέσει ακόμη προϊόντα. Ξεκινήστε από τις νέες αφίξεις.</p>
        <Link href="/shop?sort=newest" className="btn btn-primary mt-8">{caps("Συνέχεια αγορών")}</Link>
      </div>
    );
  }

  return (
    <div className="container-x pt-10 lg:pt-14">
      <h1 className="font-display text-4xl font-light lg:text-5xl">
        Καλάθι <span className="text-muted">({itemCount})</span>
      </h1>
      <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_400px] lg:gap-16">
        <section aria-label="Προϊόντα καλαθιού">
          <ul className="divide-y divide-sand border-y border-sand">
            {lines.map((l) => <CartLineItem key={l.sku} line={l} large />)}
          </ul>
          <Link href="/shop" className="mt-6 inline-flex items-center gap-2 text-[13px] link-hover">
            <ArrowLeft className="size-4" strokeWidth={1.4} /> Συνέχεια αγορών
          </Link>
        </section>

        <aside aria-label="Σύνοψη" className="h-fit bg-ivory p-6 lg:sticky lg:top-28">
          <h2 className="label">{caps("Σύνοψη παραγγελίας")}</h2>
          <div className="mt-5"><FreeShippingProgress subtotal={subtotal} /></div>
          <dl className="mt-6 space-y-3 text-[14px]">
            <div className="flex justify-between"><dt>Υποσύνολο</dt><dd className="tabular-nums">{formatPrice(subtotal)}</dd></div>
            <div className="flex justify-between text-muted"><dt>Αποστολή (courier)</dt><dd className="tabular-nums">{estShipping === 0 ? "Δωρεάν" : formatPrice(estShipping)}</dd></div>
            <div className="flex justify-between border-t border-stone pt-3 text-[16px] font-semibold"><dt>Εκτιμώμενο σύνολο</dt><dd className="tabular-nums">{formatPrice(subtotal + estShipping)}</dd></div>
          </dl>
          <p className="mt-2 text-[12px] text-muted">Οι τιμές περιλαμβάνουν ΦΠΑ. Το τελικό κόστος αποστολής εξαρτάται από τον τρόπο αποστολής.</p>
          <Link href="/checkout" className="btn btn-primary mt-6 w-full">{caps("Ολοκλήρωση αγοράς")}</Link>
        </aside>
      </div>
    </div>
  );
}
