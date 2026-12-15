import { paymentMethods, shippingMethods } from "@/config/site";
import type { OrderRequest, OrderTotals, PaymentMethod, ShippingMethod } from "./types";

export function getShippingMethod(id: string): ShippingMethod | undefined {
  return shippingMethods.find((m) => m.id === id && m.enabled);
}

export function getPaymentMethod(id: string): PaymentMethod | undefined {
  return paymentMethods.find((m) => m.id === id);
}

export function shippingCost(method: ShippingMethod | undefined, subtotal: number): number {
  if (!method) return 0;
  if (method.freeOver !== null && subtotal >= method.freeOver) return 0;
  return method.price;
}

/** Payment methods available for a given shipping method. */
export function availablePaymentMethods(shippingMethodId: string): PaymentMethod[] {
  return paymentMethods.filter((p) => (p.id === "pay-in-store" ? shippingMethodId === "store-pickup" : true));
}

export function computeTotals(subtotal: number, shippingMethodId: string, paymentMethodId: string): OrderTotals {
  const shipping = shippingCost(getShippingMethod(shippingMethodId), subtotal);
  const payment = getPaymentMethod(paymentMethodId);
  const paymentFee = payment?.enabled ? payment.fee : 0;
  return { subtotal, shipping, paymentFee, total: subtotal + shipping + paymentFee };
}

export type FieldErrors = Partial<Record<string, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** Greek landline or mobile, optionally with +30 / 0030 prefix. */
const PHONE_RE = /^(?:\+30|0030)?\s?(?:2\d{9}|69\d{8})$/;
const POSTAL_RE = /^\d{3}\s?\d{2}$/;

export function validateEmail(email: string): string | undefined {
  if (!email.trim()) return "Συμπληρώστε το email σας.";
  if (!EMAIL_RE.test(email.trim())) return "Το email δεν φαίνεται σωστό (π.χ. onoma@example.gr).";
}

/** Validates checkout fields. Shared by the checkout form and the API route. */
export function validateOrderRequest(req: Partial<OrderRequest>): FieldErrors {
  const e: FieldErrors = {};
  const c = req.customer;
  const a = req.address;
  if (!c?.firstName?.trim()) e.firstName = "Συμπληρώστε το όνομά σας.";
  if (!c?.lastName?.trim()) e.lastName = "Συμπληρώστε το επώνυμό σας.";
  const emailErr = validateEmail(c?.email ?? "");
  if (emailErr) e.email = emailErr;
  const phone = (c?.phone ?? "").replace(/[\s-]/g, "");
  if (!phone) e.phone = "Συμπληρώστε ένα τηλέφωνο επικοινωνίας.";
  else if (!PHONE_RE.test(phone)) e.phone = "Εισάγετε έγκυρο ελληνικό τηλέφωνο (10 ψηφία, π.χ. 69XXXXXXXX).";

  const pickup = req.shippingMethodId === "store-pickup";
  if (!pickup) {
    if (!a?.street?.trim()) e.street = "Συμπληρώστε οδό και αριθμό.";
    if (!a?.city?.trim()) e.city = "Συμπληρώστε πόλη / περιοχή.";
    if (!a?.postalCode?.trim()) e.postalCode = "Συμπληρώστε τον ταχυδρομικό κώδικα.";
    else if (!POSTAL_RE.test(a.postalCode.trim())) e.postalCode = "Ο Τ.Κ. αποτελείται από 5 ψηφία (π.χ. 412 22).";
    if (!a?.region?.trim()) e.region = "Επιλέξτε περιφέρεια.";
  }

  if (!req.shippingMethodId || !getShippingMethod(req.shippingMethodId)) e.shippingMethodId = "Επιλέξτε τρόπο αποστολής.";
  const pay = req.paymentMethodId ? getPaymentMethod(req.paymentMethodId) : undefined;
  if (!pay) e.paymentMethodId = "Επιλέξτε τρόπο πληρωμής.";
  else if (!pay.enabled) e.paymentMethodId = "Ο τρόπος πληρωμής δεν είναι ακόμη διαθέσιμος.";
  else if (!availablePaymentMethods(req.shippingMethodId ?? "").some((p) => p.id === pay.id))
    e.paymentMethodId = "Ο τρόπος πληρωμής δεν είναι διαθέσιμος για αυτή την αποστολή.";
  if (!req.acceptTerms) e.acceptTerms = "Για να συνεχίσετε, αποδεχτείτε τους Όρους Χρήσης.";
  return e;
}
