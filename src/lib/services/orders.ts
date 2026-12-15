import { catalog } from "@/lib/repository";
import { computeTotals, getPaymentMethod, getShippingMethod, validateOrderRequest, type FieldErrors } from "@/lib/checkout";
import type { Order, OrderRequest } from "@/lib/types";

export type ServiceResult<T> = { status: number; body: T };
export type OrderResponse = { order?: Order; errors?: FieldErrors; error?: string };

/**
 * DEMONSTRATION order creation, shared by POST /api/orders (server deployments)
 * and the static GitHub Pages build (runs in the browser).
 *
 * - Re-prices every line from the catalog (client prices are never trusted on a server).
 * - Validates customer data, shipping/payment method and stock.
 * - Does NOT charge anything and does NOT persist the order.
 *   With a real backend: persist the order and create a payment session in the API route.
 */
export async function createDemoOrder(body: Partial<OrderRequest>): Promise<ServiceResult<OrderResponse>> {
  const errors = validateOrderRequest(body);
  if (Object.keys(errors).length) return { status: 422, body: { errors } };

  if (!Array.isArray(body.lines) || body.lines.length === 0) {
    return { status: 422, body: { error: "Το καλάθι σας είναι άδειο." } };
  }
  if (body.lines.length > 50) {
    return { status: 422, body: { error: "Πάρα πολλά προϊόντα σε μία παραγγελία." } };
  }

  const lines: Order["lines"] = [];
  for (const l of body.lines) {
    const product = await catalog.getProductById(String(l.productId));
    const variant = product?.variants.find((v) => v.sku === l.sku);
    const qty = Math.floor(Number(l.quantity));
    if (!product || !variant || !(qty > 0)) {
      return { status: 409, body: { error: "Ένα προϊόν του καλαθιού δεν είναι πλέον διαθέσιμο. Ανανεώστε το καλάθι σας." } };
    }
    if (qty > variant.stock) {
      return { status: 409, body: { error: `Το «${product.name}» (${variant.size}) ${variant.stock === 1 ? "έχει διαθέσιμο μόνο 1 τεμάχιο" : `έχει διαθέσιμα μόνο ${variant.stock} τεμάχια`}.` } };
    }
    const color = product.colors.find((c) => c.id === variant.colorId);
    lines.push({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      sku: variant.sku,
      colorName: color?.name ?? "",
      size: variant.size,
      unitPrice: product.price,
      quantity: qty,
      maxQuantity: variant.stock,
      lineTotal: product.price * qty,
    });
  }

  const req = body as OrderRequest;
  const subtotal = lines.reduce((n, l) => n + l.lineTotal, 0);
  const shipping = getShippingMethod(req.shippingMethodId)!;
  const payment = getPaymentMethod(req.paymentMethodId)!;
  const pickup = shipping.id === "store-pickup";

  const order: Order = {
    number: `DEMO-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    status: "demo-received",
    customer: {
      firstName: req.customer.firstName.trim(),
      lastName: req.customer.lastName.trim(),
      email: req.customer.email.trim(),
      phone: req.customer.phone.trim(),
    },
    address: pickup
      ? { street: "", city: "", postalCode: "", region: "", notes: req.address?.notes?.trim() }
      : {
          street: req.address.street.trim(),
          city: req.address.city.trim(),
          postalCode: req.address.postalCode.trim(),
          region: req.address.region.trim(),
          notes: req.address.notes?.trim(),
        },
    shippingMethod: { id: shipping.id, name: shipping.name },
    paymentMethod: { id: payment.id, name: payment.name },
    lines,
    totals: computeTotals(subtotal, shipping.id, payment.id),
    isDemo: true,
  };

  return { status: 201, body: { order } };
}
