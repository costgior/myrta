import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/catalog/page-header";
import { unsplash } from "@/data/demo/images";
import { caps } from "@/lib/format";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Σχετικά με εμάς", alternates: { canonical: "/about" } };

export default function AboutPage() {
  return (
    <>
      <PageHeader crumbs={[{ href: "/", label: "Αρχική" }, { label: "Σχετικά με εμάς" }]} eyebrow="Η ιστορία μας" title="Ένα ατελιέ στην καρδιά της Λάρισας" />
      <div className="container-x">
        <div className="relative aspect-[16/9] overflow-hidden bg-sand lg:aspect-[21/9]">
          <Image src={unsplash("1441986300917-64674bd600d8")} alt="Εσωτερικό καταστήματος ρούχων" fill sizes="100vw" className="object-cover" priority />
        </div>
        {/* TODO: replace with the business's real story. */}
        <div className="mx-auto grid max-w-5xl gap-10 py-16 md:grid-cols-2 md:gap-20 lg:py-24">
          <p className="font-display text-3xl font-light leading-snug lg:text-4xl">Επιλέγουμε λιγότερα, καλύτερα κομμάτια — ρούχα που φοριούνται ξανά και ξανά.</p>
          <div className="prose-shop">
            <p>Το {siteConfig.name} είναι ένα κατάστημα ένδυσης στη Λάρισα με γυναικεία και ανδρικά ρούχα και αξεσουάρ. Δίνουμε έμφαση στις καλές υφές, στις καθαρές γραμμές και στην προσωπική εξυπηρέτηση.</p>
            <p>Στο online κατάστημα θα βρείτε τη συλλογή μας με τις ίδιες τιμές με το φυσικό κατάστημα, με δυνατότητα δωρεάν παραλαβής και αλλαγής στη Λάρισα.</p>
            <p className="text-[13px] text-muted">Σημείωση: κείμενο επίδειξης — αντικαταστήστε το με την ιστορία της επιχείρησης.</p>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { t: "Επιλεγμένα υλικά", d: "Μαλλί, βαμβάκι, λινό και δέρμα, με προσοχή στην ποιότητα και την αντοχή." },
            { t: "Προσωπική εξυπηρέτηση", d: "Σας βοηθάμε να βρείτε το σωστό μέγεθος και να συνδυάσετε το σύνολό σας." },
            { t: "Τοπικά, με αγάπη", d: "Ένα κατάστημα της πόλης, με αποστολές σε όλη την Ελλάδα." },
          ].map((v) => (
            <div key={v.t} className="bg-ivory p-8">
              <p className="font-display text-2xl">{v.t}</p>
              <p className="mt-3 text-[14px] leading-relaxed text-charcoal">{v.d}</p>
            </div>
          ))}
        </div>
        <div className="py-16 text-center">
          <Link href="/shop" className="btn btn-primary">{caps("Ανακαλύψτε τη συλλογή")}</Link>
        </div>
      </div>
    </>
  );
}
