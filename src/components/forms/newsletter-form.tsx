"use client";

import { useState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { validateEmail } from "@/lib/checkout";
import { cn } from "@/lib/cn";

type Status = { kind: "idle" } | { kind: "loading" } | { kind: "success"; message: string } | { kind: "error"; message: string };

export function NewsletterForm({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const err = validateEmail(email);
    if (err) return setStatus({ kind: "error", message: err });
    if (!consent) return setStatus({ kind: "error", message: "Χρειαζόμαστε τη συγκατάθεσή σας για να σας στέλνουμε email." });
    setStatus({ kind: "loading" });
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, consent }),
      });
      const data = (await res.json()) as { message?: string; error?: string };
      if (!res.ok) throw new Error(data.error ?? "Κάτι πήγε στραβά.");
      setStatus({ kind: "success", message: data.message ?? "Ευχαριστούμε!" });
      setEmail("");
      setConsent(false);
    } catch (e) {
      setStatus({ kind: "error", message: (e as Error).message || "Δεν ήταν δυνατή η εγγραφή. Δοκιμάστε ξανά." });
    }
  }

  const dark = tone === "dark";
  return (
    <form onSubmit={onSubmit} noValidate className="w-full max-w-md">
      <label htmlFor={`nl-${tone}`} className="sr-only">Email</label>
      <div className={cn("flex items-center border-b", dark ? "border-paper/60" : "border-ink")}>
        <input
          id={`nl-${tone}`}
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="Το email σας"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={status.kind === "error" || undefined}
          aria-describedby={`nl-${tone}-status`}
          className={cn("h-12 w-full bg-transparent text-[15px] outline-none", dark ? "placeholder:text-paper/50" : "placeholder:text-taupe")}
        />
        <button type="submit" disabled={status.kind === "loading"} className="grid size-12 shrink-0 place-items-center transition-transform hover:translate-x-1" aria-label="Εγγραφή στο newsletter">
          {status.kind === "loading" ? <Loader2 className="size-4 animate-spin" /> : <ArrowRight className="size-4" strokeWidth={1.4} />}
        </button>
      </div>
      <label className={cn("mt-4 flex items-start gap-2.5 text-[12px] leading-relaxed", dark ? "text-paper/75" : "text-muted")}>
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 size-4 shrink-0 accent-current" />
        <span>
          Θέλω να λαμβάνω ενημερώσεις για νέες συλλογές και προσφορές. Μπορώ να διαγραφώ ανά πάσα στιγμή. Διαβάστε την{" "}
          <a href="/privacy" className="underline underline-offset-2">Πολιτική Απορρήτου</a>.
        </span>
      </label>
      <p id={`nl-${tone}-status`} role="status" className={cn("mt-3 min-h-5 text-[13px]", status.kind === "error" && (dark ? "text-[#f3b2a9]" : "text-sale"))}>
        {status.kind === "success" || status.kind === "error" ? status.message : ""}
      </p>
    </form>
  );
}
