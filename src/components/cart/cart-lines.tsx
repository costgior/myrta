"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import type { CartLine } from "@/lib/types";
import { useStore } from "@/components/providers/store-provider";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/cn";

export function QuantityControl({
  value,
  max,
  onChange,
  label,
  size = "sm",
}: {
  value: number;
  max: number;
  onChange: (n: number) => void;
  label: string;
  size?: "sm" | "md";
}) {
  const h = size === "md" ? "h-12" : "h-9";
  return (
    <div className={cn("inline-flex items-center border border-stone", h)} role="group" aria-label={label}>
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={value <= 1}
        className={cn("grid place-items-center transition-opacity disabled:opacity-30", size === "md" ? "w-11" : "w-8")}
        aria-label="Μείωση ποσότητας"
      >
        <Minus className="size-3.5" strokeWidth={1.5} />
      </button>
      <span className="min-w-6 text-center text-[13px] tabular-nums" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        className={cn("grid place-items-center transition-opacity disabled:opacity-30", size === "md" ? "w-11" : "w-8")}
        aria-label="Αύξηση ποσότητας"
      >
        <Plus className="size-3.5" strokeWidth={1.5} />
      </button>
    </div>
  );
}

export function CartLineItem({ line, onNavigate, large }: { line: CartLine; onNavigate?: () => void; large?: boolean }) {
  const { setQuantity, removeLine } = useStore();
  return (
    <li className="flex gap-4 py-5">
      <Link
        href={`/product/${line.slug}`}
        onClick={onNavigate}
        className={cn("relative shrink-0 overflow-hidden bg-sand", large ? "h-40 w-30 sm:h-48 sm:w-36" : "h-32 w-24")}
      >
        <Image src={line.image.src} alt={line.image.alt} fill sizes="144px" className="object-cover" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <Link href={`/product/${line.slug}`} onClick={onNavigate} className="text-[14px] leading-snug link-hover">
            {line.name}
          </Link>
          <button
            type="button"
            onClick={() => removeLine(line.sku)}
            className="-mr-1.5 -mt-1 grid size-8 shrink-0 place-items-center text-muted transition-colors hover:text-ink"
            aria-label={`Αφαίρεση: ${line.name}`}
          >
            <X className="size-4" strokeWidth={1.4} />
          </button>
        </div>
        <p className="mt-1 text-[12px] text-muted">
          {line.colorName} · {line.size}
        </p>
        <p className="mt-1 text-[13px]">{formatPrice(line.unitPrice)}</p>
        <div className="mt-auto flex items-end justify-between pt-3">
          <QuantityControl
            value={line.quantity}
            max={line.maxQuantity}
            onChange={(n) => setQuantity(line.sku, n)}
            label={`Ποσότητα για ${line.name}`}
          />
          <p className="text-[14px] font-medium tabular-nums">{formatPrice(line.unitPrice * line.quantity)}</p>
        </div>
        {line.quantity >= line.maxQuantity && (
          <p className="mt-2 text-[12px] text-muted">Μέγιστη διαθέσιμη ποσότητα.</p>
        )}
      </div>
    </li>
  );
}
