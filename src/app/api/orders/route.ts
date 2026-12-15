import { NextResponse } from "next/server";
import { catalog } from "@/lib/repository";
import { computeTotals, getPaymentMethod, getShippingMethod, validateOrderRequest } from "@/lib/checkout";
import type { Order, OrderRequest } from "@/lib/types";

/**
 * POST /api/orders — DEMONSTRATION checkout.
 *
 * - Re-prices every line from the catalog (client prices are never trusted).
 * - Validates customer data, shipping/payment method and stock.
 * - Does NOT charge anything and does NOT persist the order: there is no
 *   database or payment provider yet. Persist the order and create a payment
 *   session here once those exist (see README).
 */
export async function POST(request: Request) {
  let body: Partial<OrderRequest>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Μη έγκυρο αίτημα." }, { status: 400 });
  }

  const errors = validateOrderRequest(body);
  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 422 });

  if (!Array.isArray(body.lines) || body.lines.length === 0) {
    return NextResponse.json({ error: "Το καλάθι σας είναι άδειο." }, { status: 422 });
  }
  if (body.lines.length > 50) {
    return NextResponse.json({ error: "Πάρα πολλά προϊόντα σε μία παραγγελία." }, { status: 422 });
  }

  const lines: Order["lines"] = [];
  for (const l of body.lines) {
    const product = await catalog.getProductById(String(l.productId));
    const variant = product?.variants.find((v) => v.sku === l.sku);
    const qty = Math.floor(Number(l.quantity));
    if (!product || !variant || !(qty > 0)) {
      return NextResponse.json({ error: "Ένα προϊόν του καλαθιού δεν είναι πλέον διαθέσιμο. Ανανεώστε το καλάθι σας." }, { status: 409 });
    }
    if (qty > variant.stock) {
      return NextResponse.json(
        { error: `Το «${product.name}» (${variant.size}) ${variant.stock === 1 ? "έχει διαθέσιμο μόνο 1 τεμάχιο" : `έχει διαθέσιμα μόνο ${variant.stock} τεμάχια`}.` },
        { status: 409 }
      );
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

  return NextResponse.json({ order }, { status: 201 });
}
