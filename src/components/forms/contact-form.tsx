"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { caps } from "@/lib/format";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

export function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", subject: "Γενική ερώτηση", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  const set = (k: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      const data = (await res.json()) as { message?: string; errors?: Errors; error?: string };
      if (!res.ok) {
        setErrors(data.errors ?? {});
        setStatus("error");
        setMessage(data.error ?? "Ελέγξτε τα πεδία της φόρμας.");
        return;
      }
      setStatus("done");
      setMessage(data.message ?? "");
      setValues({ name: "", email: "", subject: "Γενική ερώτηση", message: "" });
    } catch {
      setStatus("error");
      setMessage("Παρουσιάστηκε σφάλμα δικτύου. Δοκιμάστε ξανά.");
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="field-label">Ονοματεπώνυμο</label>
          <input id="c-name" className="field" autoComplete="name" value={values.name} onChange={set("name")} aria-invalid={!!errors.name} />
          {errors.name && <p className="field-error">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="c-email" className="field-label">Email</label>
          <input id="c-email" type="email" className="field" autoComplete="email" value={values.email} onChange={set("email")} aria-invalid={!!errors.email} />
          {errors.email && <p className="field-error">{errors.email}</p>}
        </div>
      </div>
      <div>
        <label htmlFor="c-subject" className="field-label">Θέμα</label>
        <select id="c-subject" className="field" value={values.subject} onChange={set("subject")}>
          <option>Γενική ερώτηση</option>
          <option>Παραγγελία</option>
          <option>Επιστροφή ή αλλαγή</option>
          <option>Μεγέθη και διαθεσιμότητα</option>
        </select>
      </div>
      <div>
        <label htmlFor="c-message" className="field-label">Μήνυμα</label>
        <textarea id="c-message" rows={6} className="field h-auto py-3" value={values.message} onChange={set("message")} aria-invalid={!!errors.message} maxLength={2000} />
        {errors.message && <p className="field-error">{errors.message}</p>}
      </div>
      <div>
        <button type="submit" disabled={status === "loading"} className="btn btn-primary">
          {status === "loading" && <Loader2 className="size-4 animate-spin" />} {caps("Αποστολή μηνύματος")}
        </button>
        <p role="status" className={`mt-4 text-[14px] ${status === "error" ? "text-sale" : "text-success"}`}>{status === "done" || status === "error" ? message : ""}</p>
      </div>
    </form>
  );
}
