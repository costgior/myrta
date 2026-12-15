import type { Product } from "@/lib/types";
import type { SortKey } from "./types";

/** Normalises Greek text for accent-insensitive search. */
export function normalizeSearch(text: string): string {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase("el-GR").replace(/ς/g, "σ");
}

export function sortProducts(products: Product[], sort: SortKey = "featured"): Product[] {
  const list = [...products];
  switch (sort) {
    case "newest":
      return list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    case "price-asc":
      return list.sort((a, b) => a.price - b.price);
    case "price-desc":
      return list.sort((a, b) => b.price - a.price);
    case "popular":
      return list.sort((a, b) => b.popularity - a.popularity);
    default:
      return list;
  }
}
