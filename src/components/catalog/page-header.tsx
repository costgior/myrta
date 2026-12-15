import Link from "next/link";
import { caps } from "@/lib/format";

export interface Crumb {
  href?: string;
  label: string;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Διαδρομή" className="text-[12px] text-muted">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((c, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden="true">/</span>}
            {c.href ? <Link href={c.href} className="link-hover">{c.label}</Link> : <span aria-current="page" className="text-ink">{c.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHeader({ eyebrow, title, text, crumbs }: { eyebrow?: string; title: string; text?: string; crumbs?: Crumb[] }) {
  return (
    <header className="container-x pt-8 pb-8 lg:pt-12 lg:pb-10">
      {crumbs && <Breadcrumbs items={crumbs} />}
      {eyebrow && <p className="label mt-8 text-muted">{caps(eyebrow)}</p>}
      <h1 className="mt-3 font-display text-4xl font-light lg:text-6xl">{title}</h1>
      {text && <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-charcoal">{text}</p>}
    </header>
  );
}
