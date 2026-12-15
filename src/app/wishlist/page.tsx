import type { Metadata } from "next";
import { catalog } from "@/lib/repository";
import { WishlistView } from "@/components/product/wishlist-view";
import { PageHeader } from "@/components/catalog/page-header";

export const metadata: Metadata = { title: "Λίστα επιθυμιών", robots: { index: false } };

export default async function WishlistPage() {
  const products = await catalog.listProducts();
  return (
    <>
      <PageHeader crumbs={[{ href: "/", label: "Αρχική" }, { label: "Λίστα επιθυμιών" }]} title="Λίστα επιθυμιών" />
      <WishlistView products={products} />
    </>
  );
}
