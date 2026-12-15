import type { Metadata } from "next";
import { Suspense } from "react";
import { catalog } from "@/lib/repository";
import { SearchResults } from "@/components/search/search-results";

export const metadata: Metadata = { title: "Αναζήτηση", robots: { index: false } };

/** Static page: results are filtered in the browser from the ?q= parameter. */
export default async function SearchPage() {
  const [products, categories] = await Promise.all([catalog.listProducts(), catalog.listCategories()]);
  return (
    <Suspense fallback={<div className="container-x py-24" aria-busy="true" />}>
      <SearchResults products={products} categoryNames={Object.fromEntries(categories.map((c) => [c.id, c.name]))} />
    </Suspense>
  );
}
