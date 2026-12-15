import Image from "next/image";
import type { Order } from "@/lib/types";
import { formatDate, formatPrice } from "@/lib/format";

export function OrderSummary({ order }: { order: Order }) {
  const pickup = order.shippingMethod.id === "store-pickup";
  return (
    <div className="border border-sand">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-sand bg-ivory px-5 py-4">
        <p className="text-[14px]">Αρ. παραγγελίας <strong className="font-semibold">{order.number}</strong></p>
        <p className="text-[12px] text-muted">{formatDate(order.createdAt)}</p>
      </div>
      <ul className="divide-y divide-sand px-5">
        {order.lines.map((l) => (
          <li key={l.sku} className="flex gap-4 py-4">
            <div className="relative h-24 w-18 shrink-0 overflow-hidden bg-sand">
              <Image src={l.image.src} alt={l.image.alt} fill sizes="72px" className="object-cover" />
            </div>
            <div className="flex-1 text-[13px]">
              <p className="text-[14px]">{l.name}</p>
              <p className="text-muted">{l.colorName} · {l.size} · Ποσότητα {l.quantity}</p>
            </div>
            <p className="text-[14px] tabular-nums">{formatPrice(l.lineTotal)}</p>
          </li>
        ))}
      </ul>
      <div className="grid gap-6 border-t border-sand px-5 py-5 text-[13px] sm:grid-cols-2">
        <div className="space-y-1 text-charcoal">
          <p className="font-semibold text-ink">{pickup ? "Παραλαβή" : "Αποστολή σε"}</p>
          <p>{order.customer.firstName} {order.customer.lastName}</p>
          {!pickup && <p>{order.address.street}, {order.address.postalCode} {order.address.city}, {order.address.region}</p>}
          <p>{order.customer.email} · {order.customer.phone}</p>
          <p className="pt-2">{order.shippingMethod.name}</p>
          <p>{order.paymentMethod.name}</p>
        </div>
        <dl className="space-y-2 text-[14px]">
          <div className="flex justify-between"><dt>Υποσύνολο</dt><dd className="tabular-nums">{formatPrice(order.totals.subtotal)}</dd></div>
          <div className="flex justify-between"><dt>Αποστολή</dt><dd className="tabular-nums">{order.totals.shipping === 0 ? "Δωρεάν" : formatPrice(order.totals.shipping)}</dd></div>
          {order.totals.paymentFee > 0 && <div className="flex justify-between"><dt>Αντικαταβολή</dt><dd className="tabular-nums">{formatPrice(order.totals.paymentFee)}</dd></div>}
          <div className="flex justify-between border-t border-sand pt-2 font-semibold"><dt>Σύνολο</dt><dd className="tabular-nums">{formatPrice(order.totals.total)}</dd></div>
        </dl>
      </div>
    </div>
  );
}
