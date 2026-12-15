import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { catalog } from "@/lib/repository";
import { Catalog } from "@/components/catalog/catalog";
import { CatalogSkeleton } from "@/components/catalog/catalog-skeleton";
import { PageHeader } from "@/components/catalog/page-header";

type Props = { params: Promise<{ category: string }> };

export async function generateStaticParams() {
  const categories = await catalog.listCategories();
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: slug } = await params;
  const category = await catalog.getCategoryBySlug(slug);
  if (!category) return {};
  return {
    title: category.name,
    description: category.description,
    alternates: { canonical: `/shop/${category.slug}` },
    openGraph: { images: [{ url: category.image.src }] },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category: slug } = await params;
  const category = await catalog.getCategoryBySlug(slug);
  if (!category) notFound();
  const [products, categories] = await Promise.all([catalog.listProducts({ categoryId: category.id }), catalog.listCategories()]);

  return (
    <>
      <PageHeader
        crumbs={[{ href: "/", label: "Αρχική" }, { href: "/shop", label: "Κατάστημα" }, { label: category.name }]}
        title={category.name}
        text={category.description}
      />
      <Suspense fallback={<CatalogSkeleton />}>
        <Catalog products={products} categories={categories} category={category} />
      </Suspense>
    </>
  );
}
