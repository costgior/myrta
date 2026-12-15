"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { CheckCircle2, Info } from "lucide-react";
import type { Order } from "@/lib/types";
import { readStorage, STORAGE_KEYS } from "@/lib/storage";
import { OrderSummary } from "./order-summary";
import { caps } from "@/lib/format";

export function ConfirmationView() {
  const number = useSearchParams().get("order");
  const [order, setOrder] = useState<Order | null | undefined>(undefined);

  useEffect(() => {
    window.scrollTo(0, 0);
    const orders = readStorage<Order[]>(STORAGE_KEYS.orders, []);
    setOrder(orders.find((o) => o.number === number) ?? null);
  }, [number]);

  if (order === undefined) return <div className="container-x py-24" aria-busy="true" />;

  if (!order) {
    return (
      <div className="container-x py-24 text-center">
        <h1 className="font-display text-4xl font-light">Δεν βρέθηκε η παραγγελία</h1>
        <p className="mt-3 text-[15px] text-muted">Ο σύνδεσμος δεν αντιστοιχεί σε παραγγελία αυτής της συσκευής.</p>
        <Link href="/shop" className="btn btn-primary mt-8">{caps("Συνέχεια αγορών")}</Link>
      </div>
    );
  }

  return (
    <div className="container-x max-w-3xl py-14 lg:py-20">
      <CheckCircle2 className="size-10 text-success" strokeWidth={1.2} />
      <h1 className="mt-5 font-display text-4xl font-light lg:text-5xl">Η δοκιμαστική παραγγελία καταχωρήθηκε</h1>
      <p className="mt-4 text-[15px] leading-relaxed text-charcoal">
        Ευχαριστούμε, {order.customer.firstName}. Τα στοιχεία της παραγγελίας ελέγχθηκαν με επιτυχία.
      </p>
      <div className="mt-6 flex gap-3 border border-stone bg-ivory p-4 text-[13px] leading-relaxed text-charcoal">
        <Info className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} />
        <p>
          <strong>Λειτουργία επίδειξης:</strong> δεν έγινε καμία χρέωση, δεν στάλθηκε email και η παραγγελία δεν θα
          εκτελεστεί. Αποθηκεύτηκε μόνο σε αυτόν τον browser, ώστε να εμφανίζεται στον λογαριασμό σας.
        </p>
      </div>
      <div className="mt-10"><OrderSummary order={order} /></div>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/shop" className="btn btn-primary">{caps("Συνέχεια αγορών")}</Link>
        <Link href="/account" className="btn btn-outline">{caps("Οι παραγγελίες μου")}</Link>
      </div>
    </div>
  );
}
