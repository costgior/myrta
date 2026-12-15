import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { catalog } from "@/lib/repository";
import { siteConfig } from "@/config/site";
import { ProductGallery } from "@/components/product/product-gallery";
import { ProductPurchase } from "@/components/product/product-purchase";
import { ProductCard } from "@/components/product/product-card";
import { Breadcrumbs } from "@/components/catalog/page-header";
import { totalStock } from "@/lib/product";
import { caps } from "@/lib/format";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const products = await catalog.listProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await catalog.getProductBySlug(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description.slice(0, 155),
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: { images: product.images.slice(0, 1).map((i) => ({ url: i.src, alt: i.alt })) },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await catalog.getProductBySlug(slug);
  if (!product) notFound();
  const [categories, related] = await Promise.all([catalog.listCategories(), catalog.getRelatedProducts(product, 4)]);
  const category = categories.find((c) => c.id === product.categoryId);
  const sub = category?.children.find((s) => s.slug === product.subcategory);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.id,
    image: product.images.map((i) => i.src),
    brand: { "@type": "Brand", name: siteConfig.name },
    material: product.materials,
    color: product.colors.map((c) => c.name).join(", "),
    offers: {
      "@type": "Offer",
      url: `${siteConfig.url}/product/${product.slug}`,
      priceCurrency: "EUR",
      price: (product.price / 100).toFixed(2),
      availability: totalStock(product) > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
    },
  };

  const details = [
    { title: "Περιγραφή", content: <p>{product.description}</p>, open: true },
    {
      title: "Σύνθεση & φροντίδα",
      content: (
        <>
          <p>{product.materials}</p>
          <ul className="mt-3 list-disc space-y-1 pl-4">{product.care.map((c) => <li key={c}>{c}</li>)}</ul>
        </>
      ),
    },
    {
      title: "Αποστολή & επιστροφές",
      content: (
        <>
          <p>Αποστολή με courier σε {siteConfig.policies.deliveryDays} ({siteConfig.policies.remoteAreaDeliveryDays} για απομακρυσμένες περιοχές). Δωρεάν για αγορές άνω των 50 €, αλλιώς 3,90 €. Δωρεάν παραλαβή από το κατάστημα στη Λάρισα.</p>
          <p className="mt-3">Μπορείτε να αλλάξετε ή να επιστρέψετε το προϊόν εντός {siteConfig.policies.returnDays} ημερών, αφόρετο και με τις ετικέτες του. <Link href="/returns" className="underline underline-offset-4">Περισσότερα</Link>.</p>
        </>
      ),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="lg:container-x lg:pt-6">
        <div className="hidden lg:block">
          <Breadcrumbs
            items={[
              { href: "/", label: "Αρχική" },
              ...(category ? [{ href: `/shop/${category.slug}`, label: category.name }] : []),
              ...(category && sub ? [{ href: `/shop/${category.slug}?sub=${sub.slug}`, label: sub.name }] : []),
              { label: product.name },
            ]}
          />
        </div>
        <div className="grid gap-8 lg:mt-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-16 xl:gap-24">
          <ProductGallery images={product.images} name={product.name} />
          <div className="px-4 sm:px-6 lg:px-0">
            <div className="lg:sticky lg:top-28">
              <ProductPurchase product={product} categoryName={sub?.name ?? category?.name ?? ""} />
              <div className="mt-2">
                {details.map((d) => (
                  <details key={d.title} open={d.open} className="group border-b border-sand py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between label [&::-webkit-details-marker]:hidden">
                      {caps(d.title)}
                      <span className="text-lg leading-none transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                    </summary>
                    <div className="pt-4 text-[14px] leading-relaxed text-charcoal">{d.content}</div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="container-x pt-24" aria-labelledby="related-title">
          <h2 id="related-title" className="font-display text-3xl font-light lg:text-4xl">Μπορεί επίσης να σας αρέσουν</h2>
          <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 lg:grid-cols-4">
            {related.map((p) => (
              <li key={p.id}><ProductCard product={p} /></li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
