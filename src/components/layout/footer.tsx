import Link from "next/link";
import type { Category } from "@/lib/types";
import { siteConfig } from "@/config/site";
import { Logo } from "@/components/brand/logo";
import { CookieSettingsLink } from "@/components/cookie/cookie-consent";
import { caps } from "@/lib/format";

const HELP = [
  { href: "/faq", label: "Συχνές ερωτήσεις" },
  { href: "/shipping", label: "Αποστολές & παράδοση" },
  { href: "/returns", label: "Επιστροφές & αλλαγές" },
  { href: "/contact", label: "Επικοινωνία" },
];
const COMPANY = [
  { href: "/about", label: "Σχετικά με εμάς" },
  { href: "/terms", label: "Όροι χρήσης" },
  { href: "/privacy", label: "Πολιτική απορρήτου" },
];

export function Footer({ categories }: { categories: Category[] }) {
  const { business, social } = siteConfig;
  const socials = Object.entries(social).filter(([, url]) => url);
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-sand bg-ivory">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo className="items-start [&>span]:pl-0" />
          <p className="mt-6 text-[14px] leading-relaxed text-muted">{siteConfig.description}</p>
          {(business.address || business.phone || business.email) && (
            <address className="mt-6 space-y-1 text-[13px] not-italic text-charcoal">
              {business.address && <p>{business.address}</p>}
              {business.phone && <p><a href={`tel:${business.phone.replace(/\s/g, "")}`} className="link-hover">{business.phone}</a></p>}
              {business.email && <p><a href={`mailto:${business.email}`} className="link-hover">{business.email}</a></p>}
            </address>
          )}
        </div>

        <FooterColumn title="Αγορές" links={[...categories.map((c) => ({ href: `/shop/${c.slug}`, label: c.name })), { href: "/shop?sort=newest", label: "Νέες αφίξεις" }, { href: "/shop?badge=sale", label: "Εκπτώσεις" }]} />
        <FooterColumn title="Εξυπηρέτηση" links={HELP} />
        <div>
          <FooterColumn title="Η εταιρεία" links={COMPANY} />
          <div className="mt-3 text-[14px]"><CookieSettingsLink /></div>
        </div>
      </div>

      <div className="border-t border-sand">
        <div className="container-x flex flex-col gap-4 py-6 text-[12px] text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {business.legalName || siteConfig.name}. Με την επιφύλαξη παντός δικαιώματος.
            {business.vatNumber && <> · ΑΦΜ {business.vatNumber}</>}
            {business.gemiNumber && <> · ΓΕΜΗ {business.gemiNumber}</>}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>Πληρωμή: Αντικαταβολή · Τραπεζική κατάθεση · Στο κατάστημα</span>
            {socials.map(([name, url]) => (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="capitalize link-hover">{name}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <nav aria-label={title}>
      <p className="label mb-5">{caps(title)}</p>
      <ul className="space-y-3 text-[14px] text-charcoal">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="link-hover">{l.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
