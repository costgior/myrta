const priceFormatter = new Intl.NumberFormat("el-GR", { style: "currency", currency: "EUR" });

/** Formats a price in cents using Greek conventions, e.g. 5995 → "59,95 €". */
export function formatPrice(cents: number): string {
  return priceFormatter.format(cents / 100);
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("el-GR", { dateStyle: "long", timeStyle: "short" }).format(new Date(iso));
}

/**
 * Greek uppercase without accents (τόνοι), as Greek typography requires.
 * CSS `text-transform: uppercase` keeps accents in some browsers, so labels
 * are uppercased here instead.
 */
export function caps(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[́̈]/g, (m) => (m === "̈" ? m : ""))
    .toLocaleUpperCase("el-GR")
    .normalize("NFC");
}

export function discountPercent(price: number, compareAt?: number): number | null {
  if (!compareAt || compareAt <= price) return null;
  return Math.round((1 - price / compareAt) * 100);
}
