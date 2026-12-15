"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ChevronRight } from "lucide-react";
import type { Category } from "@/lib/types";
import { Sheet } from "@/components/ui/sheet";
import { caps } from "@/lib/format";
import { cn } from "@/lib/cn";

const SECONDARY_LINKS = [
  { href: "/account", label: "Ο λογαριασμός μου" },
  { href: "/wishlist", label: "Λίστα επιθυμιών" },
  { href: "/shipping", label: "Αποστολές" },
  { href: "/returns", label: "Επιστροφές & αλλαγές" },
  { href: "/contact", label: "Επικοινωνία" },
];

export function MobileMenu({ open, onClose, categories }: { open: boolean; onClose: () => void; categories: Category[] }) {
  const [tab, setTab] = useState(categories[0]?.id);
  const active = categories.find((c) => c.id === tab) ?? categories[0];

  return (
    <Sheet open={open} onClose={onClose} title="Μενού" side="left" hideTitle>
      <div className="px-5 pb-8">
        <div role="tablist" aria-label="Κατηγορίες" className="flex gap-6 border-b border-sand">
          {categories.map((c) => (
            <button
              key={c.id}
              role="tab"
              type="button"
              aria-selected={c.id === active?.id}
              onClick={() => setTab(c.id)}
              className={cn(
                "label -mb-px border-b py-3 transition-colors",
                c.id === active?.id ? "border-ink text-ink" : "border-transparent text-muted"
              )}
            >
              {caps(c.name)}
            </button>
          ))}
        </div>

        {active && (
          <div role="tabpanel" className="animate-fade-in">
            <Link href={`/shop/${active.slug}`} onClick={onClose} className="relative mt-5 block aspect-[16/10] overflow-hidden bg-sand">
              <Image src={active.image.src} alt={active.image.alt} fill sizes="400px" className="object-cover" />
              <span className="absolute bottom-3 left-3 bg-paper px-3 py-1.5 label">{caps("Δείτε τα όλα")}</span>
            </Link>
            <ul className="mt-4">
              {active.children.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/shop/${active.slug}?sub=${s.slug}`}
                    onClick={onClose}
                    className="flex items-center justify-between border-b border-sand py-4 font-display text-xl"
                  >
                    {s.name}
                    <ChevronRight className="size-4 text-muted" strokeWidth={1.3} />
                  </Link>
                </li>
              ))}
              <li>
                <Link href={`/shop/${active.slug}?badge=sale`} onClick={onClose} className="flex items-center justify-between border-b border-sand py-4 font-display text-xl text-sale">
                  Εκπτώσεις
                  <ChevronRight className="size-4" strokeWidth={1.3} />
                </Link>
              </li>
            </ul>
          </div>
        )}

        <ul className="mt-8 space-y-3 text-[14px] text-charcoal">
          {SECONDARY_LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={onClose}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Sheet>
  );
}
