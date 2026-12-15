"use client";

import { caps } from "@/lib/format";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="container-x flex flex-col items-center py-28 text-center">
      <h1 className="font-display text-4xl font-light">Κάτι πήγε στραβά</h1>
      <p className="mt-4 max-w-md text-[15px] text-muted">Παρουσιάστηκε ένα απρόσμενο σφάλμα. Δοκιμάστε ξανά σε λίγο.</p>
      <button type="button" onClick={reset} className="btn btn-primary mt-8">{caps("Δοκιμάστε ξανά")}</button>
    </div>
  );
}
