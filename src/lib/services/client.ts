/**
 * Browser-side access to store services.
 *
 * - Server deployment (Vercel, Node): calls the API routes in src/app/api.
 * - Static deployment (GitHub Pages, NEXT_PUBLIC_STATIC_EXPORT=true): there is
 *   no server, so the same demo logic runs in the browser.
 */
import type { OrderRequest, Product } from "@/lib/types";
import { createDemoOrder, type OrderResponse, type ServiceResult } from "./orders";
import { sendContactMessage, subscribeNewsletter, type MessageResponse } from "./forms";

export const IS_STATIC = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

async function post<T>(path: string, body: unknown): Promise<ServiceResult<T>> {
  const res = await fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  return { status: res.status, body: (await res.json()) as T };
}

export async function placeOrder(req: OrderRequest): Promise<ServiceResult<OrderResponse>> {
  return IS_STATIC ? createDemoOrder(req) : post<OrderResponse>("/api/orders", req);
}

export async function newsletter(body: { email: string; consent: boolean }): Promise<ServiceResult<MessageResponse>> {
  return IS_STATIC ? subscribeNewsletter(body) : post<MessageResponse>("/api/newsletter", body);
}

export async function contact(body: Record<string, string>): Promise<ServiceResult<MessageResponse>> {
  return IS_STATIC ? sendContactMessage(body) : post<MessageResponse>("/api/contact", body);
}

export async function searchProducts(q: string, limit: number, signal?: AbortSignal): Promise<Product[]> {
  if (IS_STATIC) {
    const { catalog } = await import("@/lib/repository");
    return catalog.listProducts({ search: q, limit });
  }
  const res = await fetch(`/api/products?q=${encodeURIComponent(q)}&limit=${limit}`, { signal });
  if (!res.ok) throw new Error(String(res.status));
  return ((await res.json()) as { products: Product[] }).products;
}
