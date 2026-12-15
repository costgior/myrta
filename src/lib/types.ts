/** Domain types shared by UI, repository layer and API routes. */

export type CategoryId = string;

export interface Category {
  id: CategoryId;
  slug: string;
  name: string;
  description?: string;
  image: ImageAsset;
  /** Sub-categories shown in menus and catalog filters. */
  children: SubCategory[];
  /** Sort order in navigation. */
  position: number;
}

export interface SubCategory {
  slug: string;
  name: string;
}

export interface ImageAsset {
  src: string;
  alt: string;
}

export interface ColorOption {
  id: string;
  name: string;
  /** CSS colour for the swatch. */
  hex: string;
}

export type Badge = "new" | "sale" | "bestseller";

export interface ProductVariant {
  sku: string;
  colorId: string;
  size: string;
  stock: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  categoryId: CategoryId;
  subcategory: string;
  /** Price in cents (EUR). */
  price: number;
  /** Original price in cents when on sale. */
  compareAtPrice?: number;
  description: string;
  materials: string;
  care: string[];
  colors: ColorOption[];
  sizes: string[];
  variants: ProductVariant[];
  images: ImageAsset[];
  badges: Badge[];
  /** Higher = more popular. Used for "Δημοφιλή" sorting. */
  popularity: number;
  /** ISO date, used for "Νεότερα" sorting. */
  createdAt: string;
  /** True for demonstration data that must be replaced before going live. */
  isDemo: boolean;
}

export interface CartLine {
  productId: string;
  slug: string;
  name: string;
  image: ImageAsset;
  sku: string;
  colorName: string;
  size: string;
  unitPrice: number;
  quantity: number;
  maxQuantity: number;
}

export interface ShippingMethod {
  id: string;
  name: string;
  description: string;
  /** Cost in cents. */
  price: number;
  /** Order subtotal (cents) above which shipping is free. null = never free. */
  freeOver: number | null;
  enabled: boolean;
}

export interface PaymentMethod {
  id: string;
  name: string;
  description: string;
  /** Extra fee in cents (e.g. cash on delivery). */
  fee: number;
  enabled: boolean;
  /** Online methods stay disabled until a real provider is integrated. */
  requiresProvider: boolean;
}

export interface CustomerDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

export interface ShippingAddress {
  street: string;
  city: string;
  postalCode: string;
  region: string;
  notes?: string;
}

export interface OrderRequest {
  customer: CustomerDetails;
  address: ShippingAddress;
  shippingMethodId: string;
  paymentMethodId: string;
  lines: { productId: string; sku: string; quantity: number }[];
  acceptTerms: boolean;
}

export interface OrderTotals {
  subtotal: number;
  shipping: number;
  paymentFee: number;
  total: number;
}

export interface Order {
  number: string;
  createdAt: string;
  status: "demo-received";
  customer: CustomerDetails;
  address: ShippingAddress;
  shippingMethod: Pick<ShippingMethod, "id" | "name">;
  paymentMethod: Pick<PaymentMethod, "id" | "name">;
  lines: (CartLine & { lineTotal: number })[];
  totals: OrderTotals;
  isDemo: true;
}
