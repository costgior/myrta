import { demoCategories } from "@/data/demo/categories";
import { demoProducts } from "@/data/demo/products";
import type { CatalogRepository, ProductQuery } from "./types";
import { normalizeSearch, sortProducts } from "./sort";

export const demoRepository: CatalogRepository = {
  async listCategories() {
    return [...demoCategories].sort((a, b) => a.position - b.position);
  },
  async getCategoryBySlug(slug) {
    return demoCategories.find((c) => c.slug === slug) ?? null;
  },
  async listProducts(query: ProductQuery = {}) {
    let list = demoProducts;
    if (query.categoryId) list = list.filter((p) => p.categoryId === query.categoryId);
    if (query.subcategory) list = list.filter((p) => p.subcategory === query.subcategory);
    if (query.badge) list = list.filter((p) => p.badges.includes(query.badge!));
    if (query.search) {
      const terms = normalizeSearch(query.search).split(/\s+/).filter(Boolean);
      list = list.filter((p) => {
        const category = demoCategories.find((c) => c.id === p.categoryId);
        const haystack = normalizeSearch(
          [p.name, p.description, category?.name, p.colors.map((c) => c.name).join(" ")].join(" ")
        );
        return terms.every((t) => haystack.includes(t));
      });
    }
    list = sortProducts(list, query.sort);
    return query.limit ? list.slice(0, query.limit) : list;
  },
  async getProductBySlug(slug) {
    return demoProducts.find((p) => p.slug === slug) ?? null;
  },
  async getProductById(id) {
    return demoProducts.find((p) => p.id === id) ?? null;
  },
  async getRelatedProducts(product, limit = 4) {
    const same = demoProducts.filter((p) => p.id !== product.id && p.categoryId === product.categoryId);
    const sameSub = same.filter((p) => p.subcategory === product.subcategory);
    const rest = same.filter((p) => p.subcategory !== product.subcategory);
    return [...sameSub, ...sortProducts(rest, "popular")].slice(0, limit);
  },
};
