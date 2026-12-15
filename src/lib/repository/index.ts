/**
 * Single entry point for catalog data. Swap `demoRepository` for a
 * database-backed implementation when one exists — pages and API routes
 * do not need to change.
 */
import { demoRepository } from "./demo";
import type { CatalogRepository } from "./types";

export const catalog: CatalogRepository = demoRepository;
export type { CatalogRepository, ProductQuery, SortKey } from "./types";
export { sortProducts, normalizeSearch } from "./sort";
