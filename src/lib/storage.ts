/** Safe localStorage helpers (no-ops on the server or when storage is blocked). */
export function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function writeStorage(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or blocked — cart still works for this session */
  }
}

export const STORAGE_KEYS = {
  cart: "myrta.cart.v1",
  wishlist: "myrta.wishlist.v1",
  orders: "myrta.orders.v1",
  consent: "myrta.cookie-consent.v1",
} as const;
