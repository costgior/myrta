import { NextResponse } from "next/server";
import { catalog, type SortKey } from "@/lib/repository";

const SORTS: SortKey[] = ["featured", "newest", "price-asc", "price-desc", "popular"];

/**
 * GET /api/products?q=&category=&sort=&limit=
 * Public catalog read API (used by live search; reusable by apps).
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.slice(0, 80) ?? undefined;
  const categoryId = searchParams.get("category") ?? undefined;
  const sortParam = searchParams.get("sort") as SortKey | null;
  const limit = Math.min(Math.max(Number(searchParams.get("limit")) || 24, 1), 100);
  const products = await catalog.listProducts({
    search: q,
    categoryId,
    sort: sortParam && SORTS.includes(sortParam) ? sortParam : undefined,
    limit,
  });
  return NextResponse.json({ products });
}

/**
 * POST /api/products — admin: create product.
 * Not available until authentication and a database are connected.
 * See README → "Διαχείριση (admin)".
 */
export async function POST() {
  return NextResponse.json(
    { error: "Η διαχείριση προϊόντων απαιτεί σύνδεση βάσης δεδομένων και πιστοποίηση διαχειριστή." },
    { status: 501 }
  );
}
