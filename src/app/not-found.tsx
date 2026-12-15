import Link from "next/link";
import { caps } from "@/lib/format";

export default function NotFound() {
  return (
    <div className="container-x flex flex-col items-center py-28 text-center">
      <p className="label text-muted">404</p>
      <h1 className="mt-4 font-display text-5xl font-light">Η σελίδα δεν βρέθηκε</h1>
      <p className="mt-4 max-w-md text-[15px] text-muted">Η σελίδα που αναζητάτε μπορεί να έχει μετακινηθεί ή να μην υπάρχει πια.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">{caps("Αρχική")}</Link>
        <Link href="/shop" className="btn btn-outline">{caps("Κατάστημα")}</Link>
      </div>
    </div>
  );
}
