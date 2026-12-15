"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Heart, Plus } from "lucide-react";
import type { Product } from "@/lib/types";
import { useStore } from "@/components/providers/store-provider";
import { ProductBadges } from "./badges";
import { Price } from "./price";
import { cn } from "@/lib/cn";
import { isOneSize, sizeStock, variantFor } from "@/lib/product";
import { caps } from "@/lib/format";

interface ProductCardProps {
  product: Product;
  /** Pass true for above-the-fold cards. */
  priority?: boolean;
  sizes?: string;
}

export function ProductCard({ product, priority, sizes = "(min-width: 1024px) 25vw, 50vw" }: ProductCardProps) {
  const { addLine, openCart, notify, toggleWishlist, isWishlisted } = useStore();
  const [colorId, setColorId] = useState(product.colors[0].id);
  const [quickOpen, setQuickOpen] = useState(false);
  const color = product.colors.find((c) => c.id === colorId) ?? product.colors[0];
  const href = `/product/${product.slug}`;
  const wished = isWishlisted(product.id);
  const [primary, secondary] = product.images;

  function quickAdd(size: string) {
    const variant = variantFor(product, color.id, size);
    if (!variant || variant.stock <= 0) return;
    const res = addLine(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        image: primary,
        sku: variant.sku,
        colorName: color.name,
        size,
        unitPrice: product.price,
        maxQuantity: variant.stock,
      },
      1
    );
    setQuickOpen(false);
    if (res.ok) openCart();
    else notify(res.reason);
  }

  function onWishlist() {
    const added = toggleWishlist(product.id);
    notify(added ? "Προστέθηκε στη λίστα επιθυμιών" : "Αφαιρέθηκε από τη λίστα επιθυμιών");
  }

  const allSoldOut = product.variants.every((v) => v.stock === 0);

  return (
    <article className="group relative flex flex-col">
      <div className="relative aspect-[3/4] overflow-hidden bg-sand">
        <Link href={href} className="absolute inset-0" aria-label={product.name}>
          <Image
            src={primary.src}
            alt={primary.alt}
            fill
            sizes={sizes}
            priority={priority}
            className={cn(
              "object-cover transition-all duration-700 ease-[var(--ease-soft)] group-hover:scale-[1.03]",
              secondary && "group-hover:opacity-0"
            )}
          />
          {secondary && (
            <Image
              src={secondary.src}
              alt=""
              fill
              sizes={sizes}
              className="object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
            />
          )}
        </Link>

        <ProductBadges badges={product.badges} className="pointer-events-none absolute left-2.5 top-2.5" />

        <button
          type="button"
          onClick={onWishlist}
          aria-pressed={wished}
          aria-label={wished ? `Αφαίρεση του «${product.name}» από τη λίστα επιθυμιών` : `Προσθήκη του «${product.name}» στη λίστα επιθυμιών`}
          className="absolute right-1.5 top-1.5 grid size-10 place-items-center text-ink transition-transform hover:scale-110"
        >
          <Heart className={cn("size-[18px]", wished && "fill-ink")} strokeWidth={1.4} />
        </button>

        {/* Quick add */}
        {!allSoldOut && (
          <>
            <button
              type="button"
              onClick={() => (isOneSize(product) ? quickAdd(product.sizes[0]) : setQuickOpen((v) => !v))}
              aria-expanded={isOneSize(product) ? undefined : quickOpen}
              aria-label={`Γρήγορη προσθήκη: ${product.name}`}
              className="absolute bottom-2.5 right-2.5 grid size-9 place-items-center bg-paper/90 text-ink backdrop-blur transition-all hover:bg-paper lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100"
            >
              <Plus className={cn("size-4 transition-transform", quickOpen && "rotate-45")} strokeWidth={1.5} />
            </button>
            {!isOneSize(product) && quickOpen && (
              <div className="absolute inset-x-2.5 bottom-14 animate-slide-up bg-paper/95 p-3 backdrop-blur">
                <p className="label mb-2 text-muted">{caps("Επιλέξτε μέγεθος")}</p>
                <ul className="flex flex-wrap gap-1">
                  {product.sizes.map((size) => {
                    const stock = sizeStock(product, color.id, size);
                    return (
                      <li key={size}>
                        <button
                          type="button"
                          disabled={stock === 0}
                          onClick={() => quickAdd(size)}
                          className="h-8 min-w-9 border border-stone px-2 text-[12px] transition-colors hover:border-ink disabled:text-taupe disabled:line-through disabled:hover:border-stone"
                          aria-label={stock === 0 ? `${size} — εξαντλήθηκε` : `Προσθήκη μεγέθους ${size}`}
                        >
                          {size}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </>
        )}
        {allSoldOut && (
          <span className="absolute inset-x-0 bottom-0 bg-paper/90 py-2 text-center label">{caps("Εξαντλήθηκε")}</span>
        )}
      </div>

      <div className="flex flex-col gap-1 pt-3">
        <h3 className="text-[13px] leading-snug">
          <Link href={href} className="link-hover">
            {product.name}
          </Link>
        </h3>
        <Price price={product.price} compareAt={product.compareAtPrice} />
        {product.colors.length > 1 && (
          <div className="mt-1 flex items-center gap-1.5" role="radiogroup" aria-label="Χρώμα για γρήγορη προσθήκη">
            {product.colors.map((c) => (
              <button
                key={c.id}
                type="button"
                role="radio"
                aria-checked={c.id === colorId}
                aria-label={c.name}
                title={c.name}
                onClick={() => setColorId(c.id)}
                className={cn(
                  "size-3.5 rounded-full border border-ink/15 ring-offset-2 ring-offset-paper transition",
                  c.id === colorId && "ring-1 ring-ink"
                )}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
