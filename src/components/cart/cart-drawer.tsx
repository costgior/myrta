"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { Sheet } from "@/components/ui/sheet";
import { useStore } from "@/components/providers/store-provider";
import { CartLineItem } from "./cart-lines";
import { FreeShippingProgress } from "./free-shipping-progress";
import { caps, formatPrice } from "@/lib/format";

export function CartDrawer() {
  const { cartOpen, closeCart, lines, subtotal, itemCount } = useStore();

  return (
    <Sheet
      open={cartOpen}
      onClose={closeCart}
      title={`Καλάθι (${itemCount})`}
      footer={
        lines.length > 0 ? (
          <div className="space-y-4 p-5">
            <div className="flex items-baseline justify-between">
              <span className="text-[14px]">Υποσύνολο</span>
              <span className="text-[16px] font-semibold tabular-nums">{formatPrice(subtotal)}</span>
            </div>
            <p className="text-[12px] text-muted">Τα έξοδα αποστολής υπολογίζονται στο ταμείο. Οι τιμές περιλαμβάνουν ΦΠΑ.</p>
            <div className="grid gap-2">
              <Link href="/checkout" onClick={closeCart} className="btn btn-primary w-full">
                {caps("Ολοκλήρωση αγοράς")}
              </Link>
              <Link href="/cart" onClick={closeCart} className="btn btn-outline w-full">
                {caps("Προβολή καλαθιού")}
              </Link>
            </div>
          </div>
        ) : undefined
      }
    >
      {lines.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center px-8 py-16 text-center">
          <ShoppingBag className="size-10 text-taupe" strokeWidth={1} />
          <p className="mt-5 font-display text-2xl">Το καλάθι σας είναι άδειο</p>
          <p className="mt-2 text-[14px] text-muted">Ανακαλύψτε τις νέες αφίξεις και βρείτε το επόμενο αγαπημένο σας κομμάτι.</p>
          <Link href="/shop?sort=newest" onClick={closeCart} className="btn btn-primary mt-8">
            {caps("Συνέχεια αγορών")}
          </Link>
        </div>
      ) : (
        <div className="px-5">
          <div className="pt-5">
            <FreeShippingProgress subtotal={subtotal} />
          </div>
          <ul className="divide-y divide-sand">
            {lines.map((line) => (
              <CartLineItem key={line.sku} line={line} onNavigate={closeCart} />
            ))}
          </ul>
        </div>
      )}
    </Sheet>
  );
}
