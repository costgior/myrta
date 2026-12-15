import type { Category, Product } from "@/lib/types";

export type SortKey = "featured" | "newest" | "price-asc" | "price-desc" | "popular";

export interface ProductQuery {
  categoryId?: string;
  subcategory?: string;
  search?: string;
  badge?: Product["badges"][number];
  sort?: SortKey;
  limit?: number;
}

/**
 * Storage-agnostic catalog contract. The demo implementation reads static
 * data; a database implementation (Prisma, Drizzle, Supabase, a headless
 * commerce API…) only needs to satisfy this interface.
 */
export interface CatalogRepository {
  listCategories(): Promise<Category[]>;
  getCategoryBySlug(slug: string): Promise<Category | null>;
  listProducts(query?: ProductQuery): Promise<Product[]>;
  getProductBySlug(slug: string): Promise<Product | null>;
  getProductById(id: string): Promise<Product | null>;
  getRelatedProducts(product: Product, limit?: number): Promise<Product[]>;
}

/** Admin operations — to be implemented with a real database. */
export interface CatalogAdminRepository {
  createProduct(input: Omit<Product, "id" | "isDemo">): Promise<Product>;
  updateProduct(id: string, input: Partial<Omit<Product, "id">>): Promise<Product>;
  deleteProduct(id: string): Promise<void>;
  updateStock(sku: string, stock: number): Promise<void>;
  upsertCategory(input: Category): Promise<Category>;
  deleteCategory(id: string): Promise<void>;
}
