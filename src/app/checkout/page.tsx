import type { Metadata } from "next";
import { CheckoutForm } from "@/components/checkout/checkout-form";

export const metadata: Metadata = { title: "Ολοκλήρωση αγοράς", robots: { index: false } };

export default function CheckoutPage() {
  return <CheckoutForm />;
}
