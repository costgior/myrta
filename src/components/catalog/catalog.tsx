"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import { Check, ChevronDown, SlidersHorizontal, X } from "lucide-react";
import type { Badge, Category, ColorOption, Product } from "@/lib/types";
import { sortProducts } from "@/lib/repository/sort";
import type { SortKey } from "@/lib/repository/types";
import { ProductCard } from "@/components/product/product-card";
import { Sheet } from "@/components/ui/sheet";
import { caps } from "@/lib/format";
import { cn } from "@/lib/cn";

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Προτεινόμενα" },
  { value: "newest", label: "Νεότερα" },
  { value: "popular", label: "Δημοφιλέστερα" },
  { value: "price-asc", label: "Τιμή: χαμηλή → υψηλή" },
  { value: "price-desc", label: "Τιμή: υψηλή → χαμηλή" },
];

const PRICE_RANGES = [
  { id: "0-50", label: "Έως 50 €", min: 0, max: 5000 },
  { id: "50-100", label: "50 € – 100 €", min: 5000, max: 10000 },
  { id: "100-200", label: "100 € – 200 €", min: 10000, max: 20000 },
  { id: "200+", label: "Άνω των 200 €", min: 20000, max: Infinity },
];

const BADGE_LABELS: Record<Badge, string> = { new: "Νέες αφίξεις", sale: "Σε έκπτωση", bestseller: "Best sellers" };

/** Order sizes sensibly: letter sizes, then numbers, then "one size". */
const LETTER_ORDER = ["XS", "S", "M", "L", "XL", "XXL"];
function sizeRank(s: string) {
  const i = LETTER_ORDER.indexOf(s);
  if (i >= 0) return i;
  const n = Number(s);
  return Number.isFinite(n) ? 100 + n : 1000;
}

interface CatalogProps {
  products: Product[];
  categories: Category[];
  /** Set when browsing a single category. */
  category?: Category;
}

export function Catalog({ products, categories, category }: CatalogProps) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [, startTransition] = useTransition();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const getList = (key: string) => params.get(key)?.split(",").filter(Boolean) ?? [];
  const sub = params.get("sub") ?? "";
  const cat = params.get("cat") ?? "";
  const sizes = getList("size");
  const colors = getList("color");
  const prices = getList("price");
  const badge = (params.get("badge") as Badge | null) ?? null;
  const sort = (params.get("sort") as SortKey | null) ?? "featured";

  function update(next: Record<string, string | string[] | null>) {
    const sp = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(next)) {
      const value = Array.isArray(v) ? v.join(",") : v;
      if (value) sp.set(k, value);
      else sp.delete(k);
    }
    const qs = sp.toString();
    startTransition(() => router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false }));
  }
  const toggleIn = (key: string, list: string[], value: string) =>
    update({ [key]: list.includes(value) ? list.filter((v) => v !== value) : [...list, value] });

  // Facets derived from the products in scope.
  const facets = useMemo(() => {
    const sizeSet = new Set<string>();
    const colorMap = new Map<string, ColorOption>();
    for (const p of products) {
      p.sizes.forEach((s) => sizeSet.add(s));
      p.colors.forEach((c) => colorMap.set(c.id, c));
    }
    return {
      sizes: [...sizeSet].sort((a, b) => sizeRank(a) - sizeRank(b)),
      colors: [...colorMap.values()],
    };
  }, [products]);

  const filtered = useMemo(() => {
    const list = products.filter((p) => {
      if (cat && p.categoryId !== cat) return false;
      if (sub && p.subcategory !== sub) return false;
      if (badge && !p.badges.includes(badge)) return false;
      if (colors.length && !p.colors.some((c) => colors.includes(c.id))) return false;
      if (sizes.length && !p.variants.some((v) => sizes.includes(v.size) && v.stock > 0 && (!colors.length || colors.includes(v.colorId))))
        return false;
      if (prices.length && !PRICE_RANGES.some((r) => prices.includes(r.id) && p.price >= r.min && p.price < r.max)) return false;
      return true;
    });
    return sortProducts(list, sort);
  }, [products, cat, sub, badge, sort, params]);

  const activeCount = sizes.length + colors.length + prices.length + (badge ? 1 : 0) + (sub ? 1 : 0) + (cat ? 1 : 0);
  const clearAll = () => update({ size: null, color: null, price: null, badge: null, sub: null, cat: null });

  const subcategories = category?.children ?? [];

  const filterPanel = (
    <div className="space-y-1">
      {!category && (
        <FilterGroup title="Κατηγορία" defaultOpen>
          <OptionList
            options={categories.map((c) => ({ id: c.id, label: c.name }))}
            selected={cat ? [cat] : []}
            onToggle={(id) => update({ cat: cat === id ? null : id })}
          />
        </FilterGroup>
      )}
      {subcategories.length > 0 && (
        <FilterGroup title="Κατηγορία" defaultOpen>
          <OptionList
            options={subcategories.map((s) => ({ id: s.slug, label: s.name }))}
            selected={sub ? [sub] : []}
            onToggle={(id) => update({ sub: sub === id ? null : id })}
          />
        </FilterGroup>
      )}
      <FilterGroup title="Μέγεθος" defaultOpen={!!category} count={sizes.length}>
        <ul className="flex flex-wrap gap-1.5">
          {facets.sizes.map((s) => (
            <li key={s}>
              <button
                type="button"
                aria-pressed={sizes.includes(s)}
                onClick={() => toggleIn("size", sizes, s)}
                className={cn(
                  "h-9 min-w-11 border px-2.5 text-[12px] transition-colors",
                  sizes.includes(s) ? "border-ink bg-ink text-paper" : "border-stone hover:border-ink"
                )}
              >
                {s}
              </button>
            </li>
          ))}
        </ul>
      </FilterGroup>
      <FilterGroup title="Χρώμα" defaultOpen count={colors.length}>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-2.5">
          {facets.colors.map((c) => (
            <li key={c.id}>
              <button type="button" aria-pressed={colors.includes(c.id)} onClick={() => toggleIn("color", colors, c.id)} className="flex items-center gap-2.5 text-[13px]">
                <span className={cn("grid size-5 place-items-center rounded-full border border-ink/15 ring-offset-2 ring-offset-paper", colors.includes(c.id) && "ring-1 ring-ink")} style={{ backgroundColor: c.hex }} />
                <span className={cn(colors.includes(c.id) && "font-semibold")}>{c.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </FilterGroup>
      <FilterGroup title="Τιμή" count={prices.length}>
        <OptionList options={PRICE_RANGES.map((r) => ({ id: r.id, label: r.label }))} selected={prices} onToggle={(id) => toggleIn("price", prices, id)} />
      </FilterGroup>
      <FilterGroup title="Συλλογή" count={badge ? 1 : 0}>
        <OptionList
          options={(Object.keys(BADGE_LABELS) as Badge[]).map((b) => ({ id: b, label: BADGE_LABELS[b] }))}
          selected={badge ? [badge] : []}
          onToggle={(id) => update({ badge: badge === id ? null : id })}
        />
      </FilterGroup>
    </div>
  );

  return (
    <div className="container-x">
      {/* Sub-category chips (Zara-style quick navigation) */}
      {subcategories.length > 0 && (
        <nav aria-label="Υποκατηγορίες" className="no-scrollbar -mx-4 mb-6 overflow-x-auto px-4">
          <ul className="flex gap-2">
            <li>
              <Chip active={!sub} onClick={() => update({ sub: null })}>Όλα</Chip>
            </li>
            {subcategories.map((s) => (
              <li key={s.slug}>
                <Chip active={sub === s.slug} onClick={() => update({ sub: sub === s.slug ? null : s.slug })}>{s.name}</Chip>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {/* Toolbar */}
      <div className="sticky top-16 z-30 -mx-4 flex items-center justify-between gap-3 border-y border-sand bg-paper/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 lg:top-20 lg:-mx-10 lg:px-10">
        <div className="flex items-center gap-4">
          <button type="button" onClick={() => setFiltersOpen(true)} className="flex items-center gap-2 label lg:hidden" aria-haspopup="dialog">
            <SlidersHorizontal className="size-4" strokeWidth={1.4} /> {caps("Φίλτρα")}
            {activeCount > 0 && <span className="grid size-5 place-items-center rounded-full bg-ink text-[10px] text-paper">{activeCount}</span>}
          </button>
          <p className="whitespace-nowrap text-[13px] text-muted" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? "προϊόν" : "προϊόντα"}
          </p>
        </div>
        <label className="relative flex items-center gap-2 text-[13px]">
          <span className="hidden text-muted sm:inline">Ταξινόμηση:</span>
          <select
            value={sort}
            onChange={(e) => update({ sort: e.target.value === "featured" ? null : e.target.value })}
            className="appearance-none bg-transparent pr-6 font-medium outline-none"
            aria-label="Ταξινόμηση προϊόντων"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-0 size-4" strokeWidth={1.4} />
        </label>
      </div>

      {/* Active filters */}
      {activeCount > 0 && (
        <ul className="flex flex-wrap items-center gap-2 pt-4">
          {cat && <ActiveTag onRemove={() => update({ cat: null })}>{categories.find((c) => c.id === cat)?.name}</ActiveTag>}
          {sub && <ActiveTag onRemove={() => update({ sub: null })}>{subcategories.find((s) => s.slug === sub)?.name ?? sub}</ActiveTag>}
          {sizes.map((s) => <ActiveTag key={s} onRemove={() => toggleIn("size", sizes, s)}>Μέγεθος {s}</ActiveTag>)}
          {colors.map((c) => <ActiveTag key={c} onRemove={() => toggleIn("color", colors, c)}>{facets.colors.find((x) => x.id === c)?.name ?? c}</ActiveTag>)}
          {prices.map((p) => <ActiveTag key={p} onRemove={() => toggleIn("price", prices, p)}>{PRICE_RANGES.find((r) => r.id === p)?.label}</ActiveTag>)}
          {badge && <ActiveTag onRemove={() => update({ badge: null })}>{BADGE_LABELS[badge]}</ActiveTag>}
          <li>
            <button type="button" onClick={clearAll} className="text-[13px] underline underline-offset-4">Καθαρισμός όλων</button>
          </li>
        </ul>
      )}

      <div className="grid gap-10 pt-6 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block" aria-label="Φίλτρα">
          <div className="sticky top-40">{filterPanel}</div>
        </aside>

        {filtered.length > 0 ? (
          <ul className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3">
            {filtered.map((p, i) => (
              <li key={p.id}>
                <ProductCard product={p} priority={i < 3} sizes="(min-width: 1024px) 28vw, (min-width: 768px) 33vw, 50vw" />
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex flex-col items-center py-20 text-center">
            <p className="font-display text-3xl">Δεν βρέθηκαν προϊόντα</p>
            <p className="mt-3 max-w-sm text-[14px] text-muted">Δοκιμάστε να αφαιρέσετε κάποια φίλτρα ή να δείτε όλη τη συλλογή.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              <button type="button" onClick={clearAll} className="btn btn-primary">{caps("Καθαρισμός φίλτρων")}</button>
              <Link href="/shop" className="btn btn-outline">{caps("Όλα τα προϊόντα")}</Link>
            </div>
          </div>
        )}
      </div>

      <Sheet
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        title="Φίλτρα"
        side="left"
        footer={
          <div className="grid grid-cols-2 gap-2 p-4">
            <button type="button" onClick={clearAll} className="btn btn-outline px-3">{caps("Καθαρισμός")}</button>
            <button type="button" onClick={() => setFiltersOpen(false)} className="btn btn-primary px-3">
              {caps(`Προβολή (${filtered.length})`)}
            </button>
          </div>
        }
      >
        <div className="px-5 py-2">{filterPanel}</div>
      </Sheet>
    </div>
  );
}

function FilterGroup({ title, children, defaultOpen, count = 0 }: { title: string; children: React.ReactNode; defaultOpen?: boolean; count?: number }) {
  return (
    <details open={defaultOpen || count > 0} className="group border-b border-sand py-4">
      <summary className="flex cursor-pointer list-none items-center justify-between label [&::-webkit-details-marker]:hidden">
        <span>
          {caps(title)} {count > 0 && <span className="text-muted">({count})</span>}
        </span>
        <ChevronDown className="size-4 transition-transform group-open:rotate-180" strokeWidth={1.4} />
      </summary>
      <div className="pt-4">{children}</div>
    </details>
  );
}

function OptionList({ options, selected, onToggle }: { options: { id: string; label: string }[]; selected: string[]; onToggle: (id: string) => void }) {
  return (
    <ul className="space-y-2.5">
      {options.map((o) => {
        const on = selected.includes(o.id);
        return (
          <li key={o.id}>
            <button type="button" aria-pressed={on} onClick={() => onToggle(o.id)} className="flex items-center gap-2.5 text-[13px]">
              <span className={cn("grid size-4 place-items-center border", on ? "border-ink bg-ink text-paper" : "border-stone")}>
                {on && <Check className="size-3" strokeWidth={2.5} />}
              </span>
              <span className={cn(on && "font-semibold")}>{o.label}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn("whitespace-nowrap border px-4 py-2 text-[13px] transition-colors", active ? "border-ink bg-ink text-paper" : "border-stone hover:border-ink")}
    >
      {children}
    </button>
  );
}

function ActiveTag({ children, onRemove }: { children: React.ReactNode; onRemove: () => void }) {
  return (
    <li>
      <button type="button" onClick={onRemove} className="flex items-center gap-1.5 bg-sand px-3 py-1.5 text-[12px] transition-colors hover:bg-stone" aria-label={`Αφαίρεση φίλτρου: ${children}`}>
        {children} <X className="size-3" strokeWidth={2} />
      </button>
    </li>
  );
}
