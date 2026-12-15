import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Package, RotateCcw, Store, Wallet } from "lucide-react";
import { catalog } from "@/lib/repository";
import { siteConfig } from "@/config/site";
import { unsplash } from "@/data/demo/images";
import { ProductCard } from "@/components/product/product-card";
import { ProductRail } from "@/components/product/product-rail";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { caps } from "@/lib/format";

/** Editorial content for the homepage. Move to a CMS when one is connected. */
const HERO = {
  eyebrow: "Χειμώνας 2026",
  title: ["Ζεστές υφές,", "καθαρές γραμμές"],
  text: "Μάλλινα παλτά, μαλακά πλεκτά και διαχρονική ραπτική για τις κρύες μέρες.",
  image: { src: unsplash("1485968579580-b6d095142e6e"), alt: "Γυναίκα με oversized καρό παλτό περπατά στην πόλη" },
};

const COLLECTIONS = [
  {
    eyebrow: "Συλλογή",
    title: "Το παλτό της σεζόν",
    text: "Μαλλί, κασμίρ αίσθηση και φαρδιές σιλουέτες σε καμηλό, μαύρο και καρό. Επενδύστε σε ένα κομμάτι που θα σας συνοδεύει για χρόνια.",
    href: "/shop/gynaika?sub=panoforia",
    cta: "Ανακαλύψτε τα πανωφόρια",
    image: { src: unsplash("1539533018447-63fcce2678e3"), alt: "Γυναίκα με καμηλό μάλλινο παλτό" },
  },
  {
    eyebrow: "Ανδρική ραπτική",
    title: "Σύγχρονο κοστούμι",
    text: "Ελαφριές υφάνσεις, μαλακοί ώμοι και εφαρμογή που κινείται μαζί σας — από το γραφείο ως το βραδινό τραπέζι.",
    href: "/shop/andras?sub=kostoumia",
    cta: "Δείτε τα κοστούμια",
    image: { src: unsplash("1507679799987-c73779587ccf"), alt: "Λεπτομέρεια ανδρικού κοστουμιού με γραβάτα" },
  },
];

export default async function HomePage() {
  const [categories, newArrivals, bestSellers] = await Promise.all([
    catalog.listCategories(),
    catalog.listProducts({ sort: "newest", limit: 8 }),
    catalog.listProducts({ badge: "bestseller", sort: "popular", limit: 4 }),
  ]);

  return (
    <>
      {/* ───── Hero ───── */}
      <section className="relative -mt-16 h-[92svh] min-h-[560px] overflow-hidden bg-charcoal text-paper lg:-mt-20 lg:h-[calc(100svh-36px)]">
        <Image src={HERO.image.src} alt={HERO.image.alt} fill priority sizes="100vw" className="object-cover object-[50%_30%] animate-fade-in" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/10 to-ink/30" aria-hidden="true" />
        <div className="container-x relative flex h-full flex-col justify-end pb-14 lg:pb-20">
          <p className="label animate-slide-up">{caps(HERO.eyebrow)}</p>
          <h1 className="mt-4 max-w-3xl font-display text-[44px] font-light leading-[1.02] tracking-[-0.01em] animate-slide-up sm:text-6xl lg:text-[88px]">
            {HERO.title[0]}
            <br />
            <em className="font-light">{HERO.title[1]}</em>
          </h1>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-paper/85 animate-slide-up">{HERO.text}</p>
          <div className="mt-8 flex flex-wrap gap-3 animate-slide-up">
            {categories.slice(0, 2).map((c) => (
              <Link key={c.id} href={`/shop/${c.slug}`} className="btn btn-light min-w-40">
                {caps(c.name)}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ───── Categories ───── */}
      <section className="container-x pt-20 lg:pt-28" aria-labelledby="cat-title">
        <SectionHeading id="cat-title" eyebrow="Κατηγορίες" title="Ψωνίστε ανά κατηγορία" />
        <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {categories.map((c, i) => (
            <li key={c.id}>
              <Link href={`/shop/${c.slug}`} className="group relative block aspect-[4/5] overflow-hidden bg-sand sm:aspect-[3/4]">
                <Image src={c.image.src} alt={c.image.alt} fill sizes="(min-width: 640px) 33vw, 100vw" priority={i === 0} className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-soft)] group-hover:scale-[1.04]" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/45 to-transparent" aria-hidden="true" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-paper">
                  <span className="font-display text-3xl lg:text-4xl">{c.name}</span>
                  <span className="label flex items-center gap-2 transition-transform group-hover:translate-x-1">
                    {caps("Αγορά")} <ArrowRight className="size-3.5" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ───── New arrivals ───── */}
      <section className="pt-20 lg:pt-28" aria-labelledby="new-title">
        <div className="container-x flex items-end justify-between gap-6">
          <SectionHeading id="new-title" eyebrow="Μόλις έφτασαν" title="Νέες αφίξεις" />
          <Link href="/shop?sort=newest" className="label link-underline shrink-0">{caps("Δείτε όλα")}</Link>
        </div>
        <ProductRail products={newArrivals} />
      </section>

      {/* ───── Featured collections ───── */}
      <section className="container-x space-y-20 pt-24 lg:space-y-28 lg:pt-32" aria-label="Προτεινόμενες συλλογές">
        {COLLECTIONS.map((c, i) => (
          <article key={c.title} className="grid items-center gap-8 md:grid-cols-2 md:gap-14 lg:gap-24">
            <Link href={c.href} className={`group relative block aspect-[4/5] overflow-hidden bg-sand ${i % 2 ? "md:order-2" : ""}`}>
              <Image src={c.image.src} alt={c.image.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-soft)] group-hover:scale-[1.03]" />
            </Link>
            <div className="max-w-md md:px-4">
              <p className="label text-muted">{caps(c.eyebrow)}</p>
              <h2 className="mt-4 font-display text-4xl font-light leading-tight lg:text-6xl">{c.title}</h2>
              <p className="mt-5 text-[15px] leading-relaxed text-charcoal">{c.text}</p>
              <Link href={c.href} className="btn btn-outline mt-8">{caps(c.cta)}</Link>
            </div>
          </article>
        ))}
      </section>

      {/* ───── Best sellers ───── */}
      <section className="container-x pt-24 lg:pt-32" aria-labelledby="best-title">
        <div className="flex items-end justify-between gap-6">
          <SectionHeading id="best-title" eyebrow="Οι αγαπημένες σας επιλογές" title="Best sellers" />
          <Link href="/shop?badge=bestseller" className="label link-underline shrink-0">{caps("Δείτε όλα")}</Link>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 lg:grid-cols-4">
          {bestSellers.map((p) => (
            <li key={p.id}><ProductCard product={p} /></li>
          ))}
        </ul>
      </section>

      {/* ───── Campaign banner ───── */}
      <section className="pt-24 lg:pt-32" aria-labelledby="campaign-title">
        <Link href="/shop?badge=sale" className="group relative block h-[70svh] min-h-[440px] overflow-hidden bg-charcoal text-paper">
          <Image src={unsplash("1558769132-cb1aea458c5e")} alt="Ρούχα σε ουδέτερους τόνους κρεμασμένα σε ράγα" fill sizes="100vw" className="object-cover transition-transform duration-[1600ms] ease-[var(--ease-soft)] group-hover:scale-[1.03]" />
          <div className="absolute inset-0 bg-ink/35" aria-hidden="true" />
          <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
            <p className="label">{caps("Χειμερινές εκπτώσεις")}</p>
            <h2 id="campaign-title" className="mt-5 font-display text-5xl font-light sm:text-7xl lg:text-8xl">
              Έως −30%
            </h2>
            <p className="mt-4 max-w-md text-[15px] text-paper/85">σε επιλεγμένα πανωφόρια, φορέματα και αξεσουάρ, όσο διαρκούν τα αποθέματα.</p>
            <span className="btn btn-light mt-8">{caps("Αγοράστε τώρα")}</span>
          </div>
        </Link>
      </section>

      {/* ───── Services ───── */}
      <section className="border-b border-sand" aria-label="Πλεονεκτήματα αγοράς">
        <ul className="container-x grid grid-cols-2 gap-y-10 py-14 lg:grid-cols-4">
          {[
            { icon: Package, title: "Δωρεάν αποστολή", text: "Για αγορές άνω των 50 € σε όλη την Ελλάδα" },
            { icon: RotateCcw, title: `Επιστροφές ${siteConfig.policies.returnDays} ημερών`, text: "Εύκολες αλλαγές και επιστροφές" },
            { icon: Wallet, title: "Αντικαταβολή", text: "Πληρώνετε κατά την παραλαβή" },
            { icon: Store, title: "Παραλαβή από το κατάστημα", text: "Δωρεάν, στη Λάρισα" },
          ].map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex flex-col items-center px-3 text-center">
              <Icon className="size-6" strokeWidth={1.1} />
              <p className="mt-4 text-[14px] font-semibold">{title}</p>
              <p className="mt-1 text-[13px] text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ───── Newsletter ───── */}
      <section className="container-x grid items-center gap-10 pt-24 md:grid-cols-2 lg:gap-24 lg:pt-28" aria-labelledby="nl-title">
        <div className="relative aspect-[4/3] overflow-hidden bg-sand md:aspect-[5/4]">
          <Image src={unsplash("1490481651871-ab68de25d43d")} alt="Λευκά και ουδέτερα ρούχα σε κρεμάστρες" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
        <div>
          <p className="label text-muted">{caps("Newsletter")}</p>
          <h2 id="nl-title" className="mt-4 font-display text-4xl font-light leading-tight lg:text-5xl">Μείνετε πρώτοι στις νέες αφίξεις</h2>
          <p className="mt-4 mb-8 max-w-md text-[15px] leading-relaxed text-charcoal">
            Εγγραφείτε για να μαθαίνετε πρώτοι για νέες συλλογές, αποκλειστικές προσφορές και εκδηλώσεις στο κατάστημα.
          </p>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}

function SectionHeading({ id, eyebrow, title }: { id: string; eyebrow: string; title: string }) {
  return (
    <div>
      <p className="label text-muted">{caps(eyebrow)}</p>
      <h2 id={id} className="mt-3 font-display text-3xl font-light lg:text-5xl">{title}</h2>
    </div>
  );
}
