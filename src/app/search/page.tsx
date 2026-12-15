import type { Metadata } from "next";
import Link from "next/link";
import { Search } from "lucide-react";
import { catalog } from "@/lib/repository";
import { ProductCard } from "@/components/product/product-card";
import { PageHeader } from "@/components/catalog/page-header";
import { caps } from "@/lib/format";

export const metadata: Metadata = { title: "Αναζήτηση", robots: { index: false } };

type Props = { searchParams: Promise<{ q?: string }> };

export default async function SearchPage({ searchParams }: Props) {
  const { q = "" } = await searchParams;
  const query = q.trim().slice(0, 80);
  const results = query ? await catalog.listProducts({ search: query }) : [];

  return (
    <>
      <PageHeader crumbs={[{ href: "/", label: "Αρχική" }, { label: "Αναζήτηση" }]} title={query ? `«${query}»` : "Αναζήτηση"} />
      <div className="container-x">
        <form action="/search" role="search" className="flex max-w-xl items-center gap-3 border-b border-ink pb-2">
          <Search className="size-4 shrink-0" strokeWidth={1.4} />
          <label htmlFor="q" className="sr-only">Αναζήτηση</label>
          <input id="q" name="q" type="search" defaultValue={query} placeholder="Αναζητήστε προϊόντα…" className="h-10 w-full bg-transparent outline-none" />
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
