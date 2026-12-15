import type { Metadata } from "next";
import { Suspense } from "react";
import { catalog } from "@/lib/repository";
import { Catalog } from "@/components/catalog/catalog";
import { CatalogSkeleton } from "@/components/catalog/catalog-skeleton";
import { PageHeader } from "@/components/catalog/page-header";

export const metadata: Metadata = {
  title: "Όλα τα προϊόντα",
  description: "Γυναικεία και ανδρική ένδυση και αξεσουάρ. Δωρεάν αποστολή άνω των 50 €.",
  alternates: { canonical: "/shop" },
};

export default async function ShopPage() {
  const [products, categories] = await Promise.all([catalog.listProducts(), catalog.listCategories()]);
  return (
    <>
      <PageHeader crumbs={[{ href: "/", label: "Αρχική" }, { label: "Κατάστημα" }]} title="Όλα τα προϊόντα" />
      <Suspense fallback={<CatalogSkeleton />}>
        <Catalog products={products} categories={categories} />
      </Suspense>
    </>
  );
}
