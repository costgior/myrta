import type { Product } from "./types";

export function totalStock(product: Product): number {
  return product.variants.reduce((sum, v) => sum + v.stock, 0);
}

export function variantFor(product: Product, colorId: string, size: string) {
  return product.variants.find((v) => v.colorId === colorId && v.size === size);
}

export function sizeStock(product: Product, colorId: string, size: string): number {
  return variantFor(product, colorId, size)?.stock ?? 0;
}

export function isOneSize(product: Product): boolean {
  return product.sizes.length === 1;
}

export const LOW_STOCK = 3;
