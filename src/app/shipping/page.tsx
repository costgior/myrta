import type { Metadata } from "next";
import { InfoPage } from "@/components/content/info-page";
import { paymentMethods, shippingMethods, siteConfig } from "@/config/site";
import { formatPrice } from "@/lib/format";

export const metadata: Metadata = { title: "Αποστολές & παράδοση", alternates: { canonical: "/shipping" } };

export default function ShippingPage() {
  return (
    <InfoPage title="Αποστολές & παράδοση" eyebrow="Εξυπηρέτηση" intro="Αποστέλλουμε σε όλη την Ελλάδα, με επιλογές που ταιριάζουν στο πρόγραμμά σας.">
      <h2>Τρόποι αποστολής</h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-[14px]">
          <thead>
            <tr className="border-b border-ink"><th className="py-2 pr-4">Τρόπος</th><th className="py-2 pr-4">Κόστος</th><th className="py-2">Δωρεάν</th></tr>
          </thead>
          <tbody>
            {shippingMethods.filter((m) => m.enabled).map((m) => (
              <tr key={m.id} className="border-b border-sand align-top">
                <td className="py-3 pr-4"><strong className="font-semibold text-ink">{m.name}</strong><br /><span className="text-muted">{m.description}</span></td>
                <td className="py-3 pr-4 tabular-nums">{m.price === 0 ? "Δωρεάν" : formatPrice(m.price)}</td>
                <td className="py-3">{m.freeOver === null ? "Πάντα" : `Άνω των ${formatPrice(m.freeOver)}`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2>Χρόνοι παράδοσης</h2>
      <p>Οι παραγγελίες που ολοκληρώνονται έως τις 14:00 τις εργάσιμες ημέρες αποστέλλονται την ίδια ημέρα. Ο συνήθης χρόνος παράδοσης είναι {siteConfig.policies.deliveryDays} για την ηπειρωτική Ελλάδα και {siteConfig.policies.remoteAreaDeliveryDays} για νησιά και δυσπρόσιτες περιοχές.</p>
      <h2>Παρακολούθηση αποστολής</h2>
      <p>Μόλις η παραγγελία σας παραδοθεί στη μεταφορική, θα λάβετε email και SMS με τον αριθμό αποστολής για να την παρακολουθείτε.</p>
      <h2>Τρόποι πληρωμής</h2>
      <ul>
        {paymentMethods.map((p) => (
          <li key={p.id}><strong>{p.name}</strong>{p.fee ? ` (+${formatPrice(p.fee)})` : ""} — {p.description}</li>
        ))}
      </ul>
    </InfoPage>
  );
}
