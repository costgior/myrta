"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Heart, Menu, Search, ShoppingBag, User } from "lucide-react";
import type { Category } from "@/lib/types";
import { Logo } from "@/components/brand/logo";
import { useStore } from "@/components/providers/store-provider";
import { MobileMenu } from "./mobile-menu";
import { SearchOverlay } from "./search-overlay";
import { caps } from "@/lib/format";
import { cn } from "@/lib/cn";

export function Header({ categories }: { categories: Category[] }) {
  const pathname = usePathname();
  const { itemCount, openCart, wishlist, hydrated } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeMega, setActiveMega] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isHome = pathname === "/";
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation.
  useEffect(() => {
    setActiveMega(null);
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  const transparent = isHome && !scrolled && !activeMega;

  const openMega = (id: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveMega(id);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setActiveMega(null), 140);
  };

  const mega = categories.find((c) => c.id === activeMega);

  return (
    <>
      <header
        className={cn(
          // On the homepage the hero is pulled up underneath this sticky header (see Hero).
          "sticky top-0 z-40 w-full transition-colors duration-500",
          "border-b",
          transparent ? "border-transparent bg-transparent text-paper" : "border-sand bg-paper/95 text-ink backdrop-blur"
        )}
        onMouseLeave={scheduleClose}
      >
        <div className="container-x grid h-16 grid-cols-[1fr_auto_1fr] items-center lg:h-20">
          {/* Left: mobile burger / desktop nav */}
          <div className="flex items-center">
            <button
              type="button"
              className="-ml-2 grid size-10 place-items-center lg:hidden"
              onClick={() => setMenuOpen(true)}
              aria-label="Άνοιγμα μενού"
              aria-expanded={menuOpen}
            >
              <Menu className="size-[22px]" strokeWidth={1.3} />
            </button>
            <nav aria-label="Κύρια πλοήγηση" className="hidden lg:block">
              <ul className="flex items-center gap-7">
                {categories.map((c) => (
                  <li key={c.id} onMouseEnter={() => openMega(c.id)}>
                    <Link
                      href={`/shop/${c.slug}`}
                      className={cn("label link-hover py-2", activeMega === c.id && "after:scale-x-100")}
                      aria-haspopup="true"
                      aria-expanded={activeMega === c.id}
                      onFocus={() => openMega(c.id)}
                    >
                      {caps(c.name)}
                    </Link>
                  </li>
                ))}
                <li onMouseEnter={() => setActiveMega(null)}>
                  <Link href="/shop?badge=sale" className="label link-hover py-2 text-current">
                    {caps("Εκπτώσεις")}
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          <Logo />

          {/* Right: actions */}
          <div className="flex items-center justify-end gap-0.5 sm:gap-1">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="grid size-10 place-items-center transition-opacity hover:opacity-60"
              aria-label="Αναζήτηση"
            >
              <Search className="size-[20px]" strokeWidth={1.3} />
            </button>
            <Link href="/account" className="hidden size-10 place-items-center transition-opacity hover:opacity-60 sm:grid" aria-label="Ο λογαριασμός μου">
              <User className="size-[20px]" strokeWidth={1.3} />
            </Link>
            <Link href="/wishlist" className="relative grid size-10 place-items-center transition-opacity hover:opacity-60" aria-label={`Λίστα επιθυμιών (${wishlist.length})`}>
              <Heart className="size-[20px]" strokeWidth={1.3} />
              {hydrated && wishlist.length > 0 && <Dot />}
            </Link>
            <button
              type="button"
              onClick={openCart}
              className="relative -mr-2 grid size-10 place-items-center transition-opacity hover:opacity-60"
              aria-label={`Καλάθι αγορών, ${itemCount} προϊόντα`}
            >
              <ShoppingBag className="size-[20px]" strokeWidth={1.3} />
              {hydrated && itemCount > 0 && (
                <span className="absolute right-0.5 top-0.5 grid min-w-4 h-4 place-items-center rounded-full bg-ink px-1 text-[10px] font-semibold text-paper">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Desktop mega menu */}
        {mega && (
          <div
            className="absolute inset-x-0 top-full hidden border-t border-sand bg-paper text-ink shadow-[0_20px_40px_-24px_rgba(0,0,0,0.25)] animate-fade-in lg:block"
            onMouseEnter={() => openMega(mega.id)}
            onMouseLeave={scheduleClose}
          >
            <div className="container-x grid grid-cols-[1fr_1fr_minmax(0,420px)] gap-10 py-10">
              <div>
                <p className="label mb-5 text-muted">{caps(mega.name)}</p>
                <ul className="space-y-3">
                  <li>
                    <Link href={`/shop/${mega.slug}`} className="font-display text-2xl link-hover">
                      Όλα τα προϊόντα
                    </Link>
                  </li>
                  {mega.children.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/shop/${mega.slug}?sub=${s.slug}`} className="font-display text-2xl link-hover">
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="label mb-5 text-muted">{caps("Ανακαλύψτε")}</p>
                <ul className="space-y-3 text-[14px]">
                  <li><Link href={`/shop/${mega.slug}?sort=newest`} className="link-hover">Νέες αφίξεις</Link></li>
                  <li><Link href={`/shop/${mega.slug}?badge=bestseller`} className="link-hover">Best sellers</Link></li>
                  <li><Link href={`/shop/${mega.slug}?badge=sale`} className="link-hover">Σε έκπτωση</Link></li>
                </ul>
                {mega.description && <p className="mt-8 max-w-xs text-[13px] leading-relaxed text-muted">{mega.description}</p>}
              </div>
              <Link href={`/shop/${mega.slug}`} className="group relative block aspect-[4/3] overflow-hidden bg-sand">
                <Image src={mega.image.src} alt={mega.image.alt} fill sizes="420px" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                <span className="absolute bottom-4 left-4 bg-paper px-3 py-2 label">{caps(`Συλλογή ${mega.name}`)}</span>
              </Link>
            </div>
          </div>
        )}
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} categories={categories} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

function Dot() {
  return <span className="absolute right-2 top-2 size-1.5 rounded-full bg-current" aria-hidden="true" />;
}
