import type { Metadata } from "next";
import { Suspense } from "react";
import { ConfirmationView } from "@/components/checkout/confirmation-view";

export const metadata: Metadata = { title: "Επιβεβαίωση παραγγελίας", robots: { index: false } };

export default function ConfirmationPage() {
  return (
    <Suspense fallback={<div className="container-x py-24" />}>
      <ConfirmationView />
    </Suspense>
  );
}
