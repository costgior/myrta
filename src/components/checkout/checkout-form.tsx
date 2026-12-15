"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { AlertCircle, Info, Loader2, Lock } from "lucide-react";
import { greekRegions, paymentMethods, shippingMethods, siteConfig } from "@/config/site";
import { availablePaymentMethods, computeTotals, shippingCost, validateOrderRequest, type FieldErrors } from "@/lib/checkout";
import { useStore } from "@/components/providers/store-provider";
import { caps, formatPrice } from "@/lib/format";
import { readStorage, STORAGE_KEYS, writeStorage } from "@/lib/storage";
import type { Order, OrderRequest } from "@/lib/types";
import { cn } from "@/lib/cn";

const EMPTY = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  street: "",
  city: "",
  postalCode: "",
  region: "",
  notes: "",
};

export function CheckoutForm() {
  const router = useRouter();
  const { lines, subtotal, hydrated, clearCart } = useStore();
  const [form, setForm] = useState(EMPTY);
  const [shippingId, setShippingId] = useState(shippingMethods.find((m) => m.enabled)!.id);
  const [paymentId, setPaymentId] = useState("cod");
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [placed, setPlaced] = useState(false);
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  const payments = useMemo(() => availablePaymentMethods(shippingId), [shippingId]);
  useEffect(() => {
    if (!payments.some((p) => p.id === paymentId && p.enabled)) setPaymentId(payments.find((p) => p.enabled)!.id);
  }, [payments, paymentId]);

  const totals = computeTotals(subtotal, shippingId, paymentId);
  const pickup = shippingId === "store-pickup";

  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  function buildRequest(): OrderRequest {
    return {
      customer: { firstName: form.firstName, lastName: form.lastName, email: form.email, phone: form.phone },
      address: { street: form.street, city: form.city, postalCode: form.postalCode, region: form.region, notes: form.notes },
      shippingMethodId: shippingId,
      paymentMethodId: paymentId,
      lines: lines.map((l) => ({ productId: l.productId, sku: l.sku, quantity: l.quantity })),
      acceptTerms,
    };
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    const req = buildRequest();
    const v = validateOrderRequest(req);
    setErrors(v);
    if (Object.keys(v).length) {
      setTimeout(() => {
        errorSummaryRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
        errorSummaryRef.current?.focus({ preventScroll: true });
      }, 0);
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(req) });
      const data = (await res.json()) as { order?: Order; errors?: FieldErrors; error?: string };
      if (!res.ok || !data.order) {
        if (data.errors) setErrors(data.errors);
        throw new Error(data.error ?? "Δεν ήταν δυνατή η καταχώριση της παραγγελίας. Ελέγξτε τα στοιχεία σας.");
      }
      const previous = readStorage<Order[]>(STORAGE_KEYS.orders, []);
      writeStorage(STORAGE_KEYS.orders, [data.order, ...previous].slice(0, 20));
      setPlaced(true);
      clearCart();
      router.push(`/checkout/confirmation?order=${encodeURIComponent(data.order.number)}`);
    } catch (err) {
      setFormError((err as Error).message || "Παρουσιάστηκε σφάλμα δικτύου. Δοκιμάστε ξανά.");
      setTimeout(() => {
        errorSummaryRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
        errorSummaryRef.current?.focus({ preventScroll: true });
      }, 0);
    } finally {
      setSubmitting(false);
    }
  }

  if (!hydrated || placed) {
    return (
      <div className="container-x flex justify-center py-24" aria-busy="true">
        <Loader2 className="size-6 animate-spin text-muted" aria-label="Φόρτωση" />
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="container-x py-24 text-center">
        <h1 className="font-display text-4xl font-light">Το καλάθι σας είναι άδειο</h1>
        <p className="mt-3 text-[15px] text-muted">Προσθέστε προϊόντα για να ολοκληρώσετε μια παραγγελία.</p>
        <Link href="/shop" className="btn btn-primary mt-8">{caps("Μετάβαση στο κατάστημα")}</Link>
      </div>
    );
  }

  const errorList = Object.entries(errors).filter(([, v]) => v);

  return (
    <form onSubmit={onSubmit} noValidate className="container-x grid gap-12 pt-10 lg:grid-cols-[1fr_420px] lg:gap-16 lg:pt-14">
      <div className="min-w-0">
        <h1 className="font-display text-4xl font-light lg:text-5xl">Ολοκλήρωση αγοράς</h1>

        <div className="mt-6 flex gap-3 border border-stone bg-ivory p-4 text-[13px] leading-relaxed text-charcoal">
          <Info className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} />
          <p>
            <strong>Δοκιμαστικό ταμείο.</strong> Οι παραγγελίες ελέγχονται αλλά <strong>δεν εκτελούνται</strong>, δεν
            αποθηκεύονται σε σύστημα του καταστήματος και <strong>δεν γίνεται καμία χρέωση</strong>. Δεν ζητάμε ποτέ
            στοιχεία κάρτας σε αυτή τη σελίδα.
          </p>
        </div>

        {(errorList.length > 0 || formError) && (
          <div ref={errorSummaryRef} tabIndex={-1} role="alert" className="mt-6 border border-sale/40 bg-sale/5 p-4 text-[13px] text-sale outline-none">
            <p className="flex items-center gap-2 font-semibold"><AlertCircle className="size-4" /> {formError ?? "Ελέγξτε τα παρακάτω πεδία:"}</p>
            {errorList.length > 0 && (
              <ul className="mt-2 list-disc space-y-0.5 pl-6">
                {errorList.map(([k, v]) => (
                  <li key={k}><a href={`#f-${k}`} className="underline underline-offset-2">{v}</a></li>
                ))}
              </ul>
            )}
          </div>
        )}

        <Section step={1} title="Στοιχεία επικοινωνίας">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="firstName" label="Όνομα" error={errors.firstName}>
              <input id="f-firstName" className="field" autoComplete="given-name" value={form.firstName} onChange={set("firstName")} aria-invalid={!!errors.firstName} />
            </Field>
            <Field id="lastName" label="Επώνυμο" error={errors.lastName}>
              <input id="f-lastName" className="field" autoComplete="family-name" value={form.lastName} onChange={set("lastName")} aria-invalid={!!errors.lastName} />
            </Field>
            <Field id="email" label="Email" error={errors.email} hint="Εκεί θα λάβετε την επιβεβαίωση.">
              <input id="f-email" type="email" inputMode="email" className="field" autoComplete="email" value={form.email} onChange={set("email")} aria-invalid={!!errors.email} />
            </Field>
            <Field id="phone" label="Κινητό τηλέφωνο" error={errors.phone} hint="Για την επικοινωνία με το courier.">
              <input id="f-phone" type="tel" inputMode="tel" className="field" autoComplete="tel" placeholder="69XXXXXXXX" value={form.phone} onChange={set("phone")} aria-invalid={!!errors.phone} />
            </Field>
          </div>
        </Section>

        <Section step={2} title="Τρόπος αποστολής">
          <fieldset id="f-shippingMethodId">
            <legend className="sr-only">Τρόπος αποστολής</legend>
            <div className="space-y-2">
              {shippingMethods.filter((m) => m.enabled).map((m) => {
                const cost = shippingCost(m, subtotal);
                return (
                  <RadioCard key={m.id} name="shipping" checked={shippingId === m.id} onChange={() => setShippingId(m.id)} title={m.name} text={m.description} aside={cost === 0 ? "Δωρεάν" : formatPrice(cost)} />
                );
              })}
            </div>
          </fieldset>
        </Section>

        <Section step={3} title={pickup ? "Παραλαβή από το κατάστημα" : "Διεύθυνση αποστολής"}>
          {pickup ? (
            <div className="text-[14px] leading-relaxed text-charcoal">
              <p>Θα σας ειδοποιήσουμε με email και SMS όταν η παραγγελία είναι έτοιμη για παραλαβή.</p>
              {siteConfig.business.address ? <p className="mt-2 font-semibold">{siteConfig.business.address}</p> : <p className="mt-2 text-muted">Η διεύθυνση του καταστήματος θα εμφανίζεται εδώ (ρύθμιση: src/config/site.ts).</p>}
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-6">
              <Field id="street" label="Οδός και αριθμός" error={errors.street} className="sm:col-span-6">
                <input id="f-street" className="field" autoComplete="street-address" value={form.street} onChange={set("street")} aria-invalid={!!errors.street} />
              </Field>
              <Field id="city" label="Πόλη / Περιοχή" error={errors.city} className="sm:col-span-3">
                <input id="f-city" className="field" autoComplete="address-level2" value={form.city} onChange={set("city")} aria-invalid={!!errors.city} />
              </Field>
              <Field id="postalCode" label="Τ.Κ." error={errors.postalCode} className="sm:col-span-3">
                <input id="f-postalCode" className="field" inputMode="numeric" autoComplete="postal-code" placeholder="412 22" maxLength={6} value={form.postalCode} onChange={set("postalCode")} aria-invalid={!!errors.postalCode} />
              </Field>
              <Field id="region" label="Περιφέρεια" error={errors.region} className="sm:col-span-6">
                <select id="f-region" className="field" autoComplete="address-level1" value={form.region} onChange={set("region")} aria-invalid={!!errors.region}>
                  <option value="">Επιλέξτε…</option>
                  {greekRegions.map((r) => <option key={r}>{r}</option>)}
                </select>
              </Field>
            </div>
          )}
          <Field id="notes" label="Σχόλια παραγγελίας (προαιρετικά)" className="mt-4">
            <textarea id="f-notes" rows={3} className="field h-auto py-3" value={form.notes} onChange={set("notes")} maxLength={500} />
          </Field>
        </Section>

        <Section step={4} title="Τρόπος πληρωμής">
          <fieldset id="f-paymentMethodId">
            <legend className="sr-only">Τρόπος πληρωμής</legend>
            <div className="space-y-2">
              {paymentMethods.filter((p) => payments.includes(p)).map((p) => (
                <RadioCard
                  key={p.id}
                  name="payment"
                  checked={paymentId === p.id}
                  disabled={!p.enabled}
                  onChange={() => setPaymentId(p.id)}
                  title={p.name}
                  text={p.description}
                  aside={!p.enabled ? "Σύντομα" : p.fee ? `+${formatPrice(p.fee)}` : undefined}
                />
              ))}
            </div>
            {errors.paymentMethodId && <p className="field-error">{errors.paymentMethodId}</p>}
          </fieldset>
        </Section>

        <div className="mt-10 border-t border-sand pt-8">
          <label id="f-acceptTerms" className="flex items-start gap-3 text-[14px] leading-relaxed">
            <input type="checkbox" checked={acceptTerms} onChange={(e) => { setAcceptTerms(e.target.checked); setErrors((er) => ({ ...er, acceptTerms: undefined })); }} className="mt-1 size-4 shrink-0 accent-ink" aria-invalid={!!errors.acceptTerms} />
            <span>
              Έχω διαβάσει και αποδέχομαι τους <Link href="/terms" target="_blank" className="underline underline-offset-4">Όρους Χρήσης</Link> και την{" "}
              <Link href="/privacy" target="_blank" className="underline underline-offset-4">Πολιτική Απορρήτου</Link>.
            </span>
          </label>
          {errors.acceptTerms && <p className="field-error">{errors.acceptTerms}</p>}
          <button type="submit" disabled={submitting} className="btn btn-primary mt-6 w-full sm:w-auto sm:min-w-80">
            {submitting ? <Loader2 className="size-4 animate-spin" /> : <Lock className="size-3.5" />}
            {caps("Υποβολή δοκιμαστικής παραγγελίας")}
          </button>
          <p className="mt-3 text-[12px] text-muted">Δεν πραγματοποιείται χρέωση. Η πληρωμή online θα ενεργοποιηθεί μετά τη σύνδεση με πάροχο πληρωμών.</p>
        </div>
      </div>

      {/* Summary */}
      <aside aria-label="Σύνοψη παραγγελίας" className="h-fit bg-ivory p-6 lg:sticky lg:top-28">
        <div className="flex items-center justify-between">
          <h2 className="label">{caps("Η παραγγελία σας")}</h2>
          <Link href="/cart" className="text-[12px] underline underline-offset-4">Επεξεργασία</Link>
        </div>
        <ul className="mt-5 max-h-80 space-y-4 overflow-y-auto pr-1">
          {lines.map((l) => (
            <li key={l.sku} className="flex gap-3">
              <div className="relative h-20 w-15 shrink-0 overflow-hidden bg-sand">
                <Image src={l.image.src} alt={l.image.alt} fill sizes="60px" className="object-cover" />
                <span className="absolute right-0 top-0 grid size-5 place-items-center bg-ink text-[10px] text-paper">{l.quantity}</span>
              </div>
              <div className="min-w-0 flex-1 text-[13px]">
                <p className="truncate">{l.name}</p>
                <p className="text-muted">{l.colorName} · {l.size}</p>
              </div>
              <p className="text-[13px] tabular-nums">{formatPrice(l.unitPrice * l.quantity)}</p>
            </li>
          ))}
        </ul>
        <dl className="mt-6 space-y-2.5 border-t border-stone pt-5 text-[14px]">
          <div className="flex justify-between"><dt>Υποσύνολο</dt><dd className="tabular-nums">{formatPrice(totals.subtotal)}</dd></div>
          <div className="flex justify-between"><dt>Αποστολή</dt><dd className="tabular-nums">{totals.shipping === 0 ? "Δωρεάν" : formatPrice(totals.shipping)}</dd></div>
          {totals.paymentFee > 0 && <div className="flex justify-between"><dt>Χρέωση αντικαταβολής</dt><dd className="tabular-nums">{formatPrice(totals.paymentFee)}</dd></div>}
          <div className="flex justify-between border-t border-stone pt-3 text-[17px] font-semibold"><dt>Σύνολο</dt><dd className="tabular-nums">{formatPrice(totals.total)}</dd></div>
        </dl>
        <p className="mt-2 text-[12px] text-muted">Συμπεριλαμβάνεται ΦΠΑ.</p>
      </aside>
    </form>
  );
}

function Section({ step, title, children }: { step: number; title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="mb-5 flex items-baseline gap-3 font-display text-2xl">
        <span className="text-[13px] font-sans text-muted tabular-nums">0{step}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Field({ id, label, error, hint, className, children }: { id: string; label: string; error?: string; hint?: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={`f-${id}`} className="field-label">{label}</label>
      {children}
      {error ? <p className="field-error">{error}</p> : hint ? <p className="mt-1.5 text-[12px] text-muted">{hint}</p> : null}
    </div>
  );
}

function RadioCard({ name, checked, onChange, title, text, aside, disabled }: { name: string; checked: boolean; onChange: () => void; title: string; text: string; aside?: string; disabled?: boolean }) {
  return (
    <label className={cn("flex items-start gap-3 border p-4 transition-colors", checked ? "border-ink" : "border-stone", disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer hover:border-ink")}>
      <input type="radio" name={name} checked={checked} onChange={onChange} disabled={disabled} className="mt-1 size-4 shrink-0 accent-ink" />
      <span className="flex-1">
        <span className="block text-[14px] font-medium">{title}</span>
        <span className="mt-0.5 block text-[13px] text-muted">{text}</span>
      </span>
      {aside && <span className="text-[13px] font-medium tabular-nums">{aside}</span>}
    </label>
  );
}
