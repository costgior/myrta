"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { Search } from "lucide-react";
import type { Product } from "@/lib/types";
import { normalizeSearch } from "@/lib/repository/sort";
import { ProductCard } from "@/components/product/product-card";
import { PageHeader } from "@/components/catalog/page-header";
import { caps } from "@/lib/format";

export function SearchResults({ products, categoryNames }: { products: Product[]; categoryNames: Record<string, string> }) {
  const router = useRouter();
  const query = (useSearchParams().get("q") ?? "").trim().slice(0, 80);

  const results = useMemo(() => {
    const terms = normalizeSearch(query).split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return products.filter((p) => {
      const haystack = normalizeSearch([p.name, p.description, categoryNames[p.categoryId], p.colors.map((c) => c.name).join(" ")].join(" "));
      return terms.every((t) => haystack.includes(t));
    });
  }, [query, products, categoryNames]);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = String(new FormData(e.currentTarget).get("q") ?? "").trim();
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
  }

  return (
    <>
      <PageHeader crumbs={[{ href: "/", label: "Αρχική" }, { label: "Αναζήτηση" }]} title={query ? `«${query}»` : "Αναζήτηση"} />
      <div className="container-x">
        <form onSubmit={onSubmit} role="search" className="flex max-w-xl items-center gap-3 border-b border-ink pb-2">
          <Search className="size-4 shrink-0" strokeWidth={1.4} />
          <label htmlFor="q" className="sr-only">Αναζήτηση</label>
          <input key={query} id="q" name="q" type="search" defaultValue={query} placeholder="Αναζητήστε προϊόντα…" className="h-10 w-full bg-transparent outline-none" />
          <button type="submit" className="label">{caps("Αναζήτηση")}</button>
        </form>
        <p className="mt-6 text-[13px] text-muted" aria-live="polite">
          {query ? `${results.length} ${results.length === 1 ? "αποτέλεσμα" : "αποτελέσματα"}` : "Πληκτρολογήστε έναν όρο αναζήτησης."}
        </p>
        {query && results.length === 0 && (
          <div className="py-16 text-center">
            <p className="font-display text-3xl">Δεν βρέθηκαν αποτελέσματα</p>
            <p className="mt-3 text-[14px] text-muted">Ελέγξτε την ορθογραφία ή δοκιμάστε μια πιο γενική λέξη.</p>
            <Link href="/shop" className="btn btn-primary mt-8">{caps("Δείτε όλα τα προϊόντα")}</Link>
          </div>
        )}
        <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {results.map((p) => (
            <li key={p.id}><ProductCard product={p} /></li>
          ))}
        </ul>
      </div>
    </>
  );
}
