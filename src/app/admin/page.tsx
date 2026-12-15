import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { catalog } from "@/lib/repository";
import { formatPrice } from "@/lib/format";
import { LOW_STOCK, totalStock } from "@/lib/product";

export const metadata: Metadata = { title: "Διαχείριση (προεπισκόπηση)", robots: { index: false, follow: false } };

/**
 * Read-only admin preview.
 * Write operations (create/edit/delete products, prices, stock, sizes, colours,
 * photos, categories) are defined in CatalogAdminRepository
 * (src/lib/repository/types.ts) and need a database + authentication.
 * In production, protect /admin with auth (e.g. middleware/proxy + session).
 */
export default async function AdminPage() {
  const [products, categories] = await Promise.all([catalog.listProducts(), catalog.listCategories()]);
  const variants = products.flatMap((p) => p.variants);
  const outOfStock = variants.filter((v) => v.stock === 0).length;
  const low = variants.filter((v) => v.stock > 0 && v.stock <= LOW_STOCK).length;

  return (
    <div className="container-x py-10">
      <p className="label text-muted">ADMIN</p>
      <h1 className="mt-2 font-display text-4xl font-light">Διαχείριση καταλόγου</h1>
      <div className="mt-6 max-w-3xl border border-stone bg-ivory p-4 text-[13px] leading-relaxed text-charcoal">
        <strong>Προεπισκόπηση μόνο για ανάγνωση.</strong> Τα δεδομένα είναι δοκιμαστικά (src/data/demo). Η προσθήκη,
        επεξεργασία και διαγραφή προϊόντων, τιμών, αποθέματος, μεγεθών, χρωμάτων, φωτογραφιών και κατηγοριών
        ενεργοποιείται μόλις συνδεθεί βάση δεδομένων και σύνδεση διαχειριστή — δείτε το README.
      </div>

      <dl className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          ["Προϊόντα", products.length],
          ["Κατηγορίες", categories.length],
          ["Παραλλαγές (SKU)", variants.length],
          ["Εξαντλημένα / λίγα", `${outOfStock} / ${low}`],
        ].map(([k, v]) => (
          <div key={k} className="border border-sand p-5">
            <dt className="text-[12px] text-muted">{k}</dt>
            <dd className="mt-1 font-display text-3xl">{v}</dd>
          </div>
        ))}
      </dl>

      <h2 className="mt-12 font-display text-2xl">Προϊόντα</h2>
      <div className="mt-4 overflow-x-auto border border-sand">
        <table className="w-full min-w-[820px] border-collapse text-left text-[13px]">
          <thead className="bg-ivory">
            <tr>
              {["", "Προϊόν", "Κατηγορία", "Τιμή", "Χρώματα", "Μεγέθη", "Απόθεμα", "Κατάσταση"].map((h) => (
                <th key={h} scope="col" className="px-3 py-3 font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {products.map((p) => {
              const stock = totalStock(p);
              const cat = categories.find((c) => c.id === p.categoryId);
              return (
                <tr key={p.id} className="border-t border-sand align-middle">
                  <td className="px-3 py-2">
                    <div className="relative h-14 w-11 overflow-hidden bg-sand"><Image src={p.images[0].src} alt="" fill sizes="44px" className="object-cover" /></div>
                  </td>
                  <td className="px-3 py-2">
                    <Link href={`/product/${p.slug}`} className="link-hover">{p.name}</Link>
                    <p className="text-[11px] text-muted">{p.id}</p>
                  </td>
                  <td className="px-3 py-2">{cat?.name} / {cat?.children.find((s) => s.slug === p.subcategory)?.name}</td>
                  <td className="px-3 py-2 tabular-nums">
                    {formatPrice(p.price)}
                    {p.compareAtPrice && <s className="ml-1 text-muted">{formatPrice(p.compareAtPrice)}</s>}
                  </td>
                  <td className="px-3 py-2">
                    <span className="flex gap-1">{p.colors.map((c) => <span key={c.id} title={c.name} className="size-3.5 rounded-full border border-ink/15" style={{ backgroundColor: c.hex }} />)}</span>
                  </td>
                  <td className="px-3 py-2">{p.sizes.join(", ")}</td>
                  <td className={`px-3 py-2 tabular-nums ${stock === 0 ? "text-sale" : ""}`}>{stock}</td>
                  <td className="px-3 py-2">{p.isDemo && <span className="bg-sand px-2 py-0.5 text-[11px]">DEMO</span>}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
