"use client";

import { useMemo, useState } from "react";
import { Heart, Ruler, Truck, RotateCcw, Store } from "lucide-react";
import type { Product } from "@/lib/types";
import { useStore } from "@/components/providers/store-provider";
import { QuantityControl } from "@/components/cart/cart-lines";
import { Sheet } from "@/components/ui/sheet";
import { Price } from "./price";
import { ProductBadges } from "./badges";
import { SizeGuide } from "./size-guide";
import { isOneSize, LOW_STOCK, sizeStock, variantFor } from "@/lib/product";
import { caps } from "@/lib/format";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/config/site";

export function ProductPurchase({ product, categoryName }: { product: Product; categoryName: string }) {
  const { addLine, openCart, notify, toggleWishlist, isWishlisted, lines } = useStore();
  const oneSize = isOneSize(product);
  const firstColorInStock = product.colors.find((c) => product.variants.some((v) => v.colorId === c.id && v.stock > 0)) ?? product.colors[0];
  const [colorId, setColorId] = useState(firstColorInStock.id);
  const [size, setSize] = useState<string | null>(oneSize ? product.sizes[0] : null);
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);

  const color = product.colors.find((c) => c.id === colorId)!;
  const variant = size ? variantFor(product, colorId, size) : undefined;
  const inCart = variant ? lines.find((l) => l.sku === variant.sku)?.quantity ?? 0 : 0;
  const available = variant ? Math.max(0, variant.stock - inCart) : 0;
  const colorSoldOut = useMemo(() => product.variants.filter((v) => v.colorId === colorId).every((v) => v.stock === 0), [product, colorId]);
  const wished = isWishlisted(product.id);

  function selectColor(id: string) {
    setColorId(id);
    setQuantity(1);
    if (size && sizeStock(product, id, size) === 0 && !oneSize) setSize(null);
  }

  function selectSize(s: string) {
    setSize(s);
    setSizeError(false);
    setQuantity(1);
  }

  function add() {
    if (!size || !variant) {
      setSizeError(true);
      return;
    }
    if (available <= 0) return;
    const res = addLine(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        image: product.images[0],
        sku: variant.sku,
        colorName: color.name,
        size,
        unitPrice: product.price,
        maxQuantity: variant.stock,
      },
      Math.min(quantity, available)
    );
    if (res.ok) {
      setQuantity(1);
      openCart();
    } else notify(res.reason);
  }

  let availability: { text: string; tone: "ok" | "low" | "out" } | null = null;
  if (colorSoldOut) availability = { text: "Εξαντλήθηκε σε αυτό το χρώμα", tone: "out" };
  else if (variant) {
    if (variant.stock === 0) availability = { text: "Εξαντλήθηκε σε αυτό το μέγεθος", tone: "out" };
    else if (variant.stock <= LOW_STOCK) availability = { text: `Τελευταία ${variant.stock} ${variant.stock === 1 ? "τεμάχιο" : "τεμάχια"}`, tone: "low" };
    else availability = { text: "Διαθέσιμο — αποστολή σε 1–3 εργάσιμες", tone: "ok" };
  }

  return (
    <div>
      <ProductBadges badges={product.badges} className="mb-4" />
      <p className="label text-muted">{caps(categoryName)}</p>
      <h1 className="mt-2 font-display text-3xl font-light leading-tight lg:text-4xl">{product.name}</h1>
      <Price price={product.price} compareAt={product.compareAtPrice} size="lg" className="mt-3" />
      <p className="mt-1 text-[12px] text-muted">Η τιμή περιλαμβάνει ΦΠΑ.</p>
      {product.isDemo && (
        <p className="mt-3 inline-block bg-sand px-2 py-1 text-[11px] text-charcoal">Δοκιμαστικό προϊόν (demo)</p>
      )}

      {/* Colour */}
      <fieldset className="mt-8">
        <legend className="text-[13px]">
          Χρώμα: <span className="font-semibold">{color.name}</span>
        </legend>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {product.colors.map((c) => {
            const soldOut = product.variants.filter((v) => v.colorId === c.id).every((v) => v.stock === 0);
            return (
              <label key={c.id} className="cursor-pointer" title={soldOut ? `${c.name} — εξαντλήθηκε` : c.name}>
                <input type="radio" name="color" aria-label={soldOut ? `${c.name} (εξαντλήθηκε)` : c.name} value={c.id} checked={c.id === colorId} onChange={() => selectColor(c.id)} className="peer sr-only" />
                <span
                  className={cn(
                    "relative block size-8 rounded-full border border-ink/15 ring-offset-2 ring-offset-paper transition peer-checked:ring-1 peer-checked:ring-ink peer-focus-visible:ring-2 peer-focus-visible:ring-ink",
                    soldOut && "opacity-40 after:absolute after:left-1/2 after:top-1/2 after:h-px after:w-9 after:-translate-x-1/2 after:-rotate-45 after:bg-ink"
                  )}
                  style={{ backgroundColor: c.hex }}
                />
                <span className="sr-only">{c.name}{soldOut ? " (εξαντλήθηκε)" : ""}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Size */}
      {!oneSize && (
        <fieldset className="mt-7" aria-describedby={sizeError ? "size-error" : undefined}>
          <div className="flex items-center justify-between">
            <legend className="text-[13px]">
              Μέγεθος{size && <>: <span className="font-semibold">{size}</span></>}
            </legend>
            <button type="button" onClick={() => setGuideOpen(true)} className="flex items-center gap-1.5 text-[12px] underline underline-offset-4">
              <Ruler className="size-3.5" strokeWidth={1.4} /> Οδηγός μεγεθών
            </button>
          </div>
          <div className="mt-3 grid grid-cols-5 gap-1.5 sm:grid-cols-6">
            {product.sizes.map((s) => {
              const stock = sizeStock(product, colorId, s);
              return (
                <label key={s} className={cn("relative", stock === 0 ? "cursor-not-allowed" : "cursor-pointer")}>
                  <input type="radio" name="size" value={s} checked={size === s} disabled={stock === 0} onChange={() => selectSize(s)} className="peer sr-only" />
                  <span
                    className={cn(
                      "flex h-11 items-center justify-center border text-[13px] transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-ink",
                      size === s ? "border-ink bg-ink text-paper" : "border-stone hover:border-ink",
                      stock === 0 && "border-sand text-taupe line-through hover:border-sand",
                      sizeError && size !== s && stock > 0 && "border-sale/60"
                    )}
                  >
                    {s}
                  </span>
                  {stock > 0 && stock <= LOW_STOCK && <span className="absolute -top-1 right-1 size-1.5 rounded-full bg-sale" aria-hidden="true" />}
                  <span className="sr-only">{stock === 0 ? " — εξαντλήθηκε" : stock <= LOW_STOCK ? " — λίγα τεμάχια" : ""}</span>
                </label>
              );
            })}
          </div>
          {sizeError && <p id="size-error" role="alert" className="mt-2 text-[13px] text-sale">Επιλέξτε μέγεθος για να συνεχίσετε.</p>}
        </fieldset>
      )}

      {/* Availability */}
      <p
        className={cn(
          "mt-5 flex items-center gap-2 text-[13px]",
          availability?.tone === "out" && "text-sale",
          availability?.tone === "low" && "text-sale",
          availability?.tone === "ok" && "text-success"
        )}
        aria-live="polite"
      >
        {availability ? (
          <>
            <span className={cn("size-2 rounded-full", availability.tone === "ok" ? "bg-success" : "bg-sale")} aria-hidden="true" />
            {availability.text}
          </>
        ) : (
          <span className="text-muted">Επιλέξτε μέγεθος για να δείτε τη διαθεσιμότητα.</span>
        )}
      </p>

      {/* Quantity + add */}
      <div className="mt-5 flex gap-2">
        <QuantityControl value={quantity} max={Math.max(1, available)} onChange={(n) => setQuantity(Math.max(1, n))} label="Ποσότητα" size="md" />
        <button
          type="button"
          onClick={add}
          disabled={colorSoldOut || (!!variant && available <= 0)}
          className="btn btn-primary flex-1 px-3 tracking-[0.1em] sm:px-6 sm:tracking-[0.16em]"
        >
          {colorSoldOut || (variant && variant.stock === 0)
            ? caps("Εξαντλήθηκε")
            : variant && available <= 0
              ? caps("Όλα στο καλάθι")
              : caps("Προσθήκη στο καλάθι")}
        </button>
        <button
          type="button"
          onClick={() => notify(toggleWishlist(product.id) ? "Προστέθηκε στη λίστα επιθυμιών" : "Αφαιρέθηκε από τη λίστα επιθυμιών")}
          aria-pressed={wished}
          aria-label={wished ? "Αφαίρεση από τη λίστα επιθυμιών" : "Προσθήκη στη λίστα επιθυμιών"}
          className="grid size-12 shrink-0 place-items-center border border-stone transition-colors hover:border-ink"
        >
          <Heart className={cn("size-[18px]", wished && "fill-ink")} strokeWidth={1.4} />
        </button>
      </div>

      <ul className="mt-8 space-y-3 border-y border-sand py-6 text-[13px] text-charcoal">
        <li className="flex gap-3"><Truck className="size-4 shrink-0" strokeWidth={1.3} /> Δωρεάν αποστολή για αγορές άνω των 50 € · {siteConfig.policies.deliveryDays}</li>
        <li className="flex gap-3"><Store className="size-4 shrink-0" strokeWidth={1.3} /> Δωρεάν παραλαβή από το κατάστημα στη Λάρισα</li>
        <li className="flex gap-3"><RotateCcw className="size-4 shrink-0" strokeWidth={1.3} /> Αλλαγές & επιστροφές εντός {siteConfig.policies.returnDays} ημερών</li>
      </ul>

      <Sheet open={guideOpen} onClose={() => setGuideOpen(false)} title="Οδηγός μεγεθών">
        <SizeGuide categoryId={product.categoryId} sizes={product.sizes} />
      </Sheet>
    </div>
  );
}
