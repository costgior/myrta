"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Loader2, Search, X } from "lucide-react";
import type { Product } from "@/lib/types";
import { Price } from "@/components/product/price";
import { caps } from "@/lib/format";

const SUGGESTIONS = ["Παλτό", "Πλεκτά", "Τζιν", "Κοστούμι", "Τσάντα", "Γυαλιά ηλίου"];

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  // Debounced live search.
  useEffect(() => {
    const q = query.trim();
    if (q.length < 2) {
      setResults(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    const controller = new AbortController();
    const t = setTimeout(async () => {
      try {
        const res = await fetch(`/api/products?q=${encodeURIComponent(q)}&limit=6`, { signal: controller.signal });
        if (!res.ok) throw new Error(String(res.status));
        const data = (await res.json()) as { products: Product[] };
        setResults(data.products);
        setError(false);
      } catch (e) {
        if ((e as Error).name !== "AbortError") setError(true);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 220);
    return () => {
      clearTimeout(t);
      controller.abort();
    };
  }, [query]);

  if (!open) return null;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    onClose();
    router.push(`/search?q=${encodeURIComponent(q)}`);
  }

  return (
    <div role="dialog" aria-modal="true" aria-label="Αναζήτηση προϊόντων" className="fixed inset-0 z-[60] overflow-y-auto bg-paper animate-fade-in">
      <div className="container-x">
        <div className="flex h-16 items-center justify-end lg:h-20">
          <button type="button" onClick={onClose} className="-mr-2 grid size-10 place-items-center" aria-label="Κλείσιμο αναζήτησης">
            <X className="size-5" strokeWidth={1.4} />
          </button>
        </div>
        <form onSubmit={submit} role="search" className="mx-auto max-w-3xl">
          <label htmlFor="site-search" className="label text-muted">
            {caps("Τι αναζητάτε;")}
          </label>
          <div className="mt-3 flex items-center gap-3 border-b border-ink pb-3">
            <Search className="size-5 shrink-0" strokeWidth={1.3} />
            <input
              ref={inputRef}
              id="site-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Αναζητήστε προϊόντα, κατηγορίες, χρώματα…"
              className="w-full bg-transparent font-display text-2xl outline-none placeholder:text-taupe sm:text-3xl"
              autoComplete="off"
            />
            {loading && <Loader2 className="size-5 animate-spin text-muted" aria-label="Φόρτωση" />}
          </div>
        </form>

        <div className="mx-auto max-w-3xl py-8" aria-live="polite">
          {!results && !error && (
            <div>
              <p className="label mb-4 text-muted">{caps("Δημοφιλείς αναζητήσεις")}</p>
              <ul className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <li key={s}>
                    <button type="button" onClick={() => setQuery(s)} className="border border-stone px-4 py-2 text-[13px] transition-colors hover:border-ink">
                      {s}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {error && <p className="text-[14px] text-sale">Η αναζήτηση δεν είναι διαθέσιμη αυτή τη στιγμή. Δοκιμάστε ξανά.</p>}
          {results && results.length === 0 && (
            <p className="text-[15px] text-charcoal">
              Δεν βρέθηκαν προϊόντα για «{query.trim()}». Δοκιμάστε μια πιο γενική λέξη, π.χ. «πλεκτό» ή «τζιν».
            </p>
          )}
          {results && results.length > 0 && (
            <>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3">
                {results.map((p) => (
                  <li key={p.id}>
                    <Link href={`/product/${p.slug}`} onClick={onClose} className="group block">
                      <div className="relative aspect-[3/4] overflow-hidden bg-sand">
                        <Image src={p.images[0].src} alt={p.images[0].alt} fill sizes="(min-width: 640px) 240px, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                      </div>
                      <p className="mt-2 text-[13px]">{p.name}</p>
                      <Price price={p.price} compareAt={p.compareAtPrice} />
                    </Link>
                  </li>
                ))}
              </ul>
              <button type="button" onClick={submit} className="btn btn-outline mt-8">
                {caps("Όλα τα αποτελέσματα")}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
