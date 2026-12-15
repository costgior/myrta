"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { CartLine } from "@/lib/types";
import { readStorage, STORAGE_KEYS, writeStorage } from "@/lib/storage";

type AddResult = { ok: true; quantity: number } | { ok: false; reason: string };

interface StoreState {
  hydrated: boolean;
  lines: CartLine[];
  itemCount: number;
  subtotal: number;
  addLine: (line: Omit<CartLine, "quantity">, quantity: number) => AddResult;
  setQuantity: (sku: string, quantity: number) => void;
  removeLine: (sku: string) => void;
  clearCart: () => void;

  wishlist: string[];
  toggleWishlist: (productId: string) => boolean;
  isWishlisted: (productId: string) => boolean;

  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;

  toast: string | null;
  notify: (message: string) => void;
}

const StoreContext = createContext<StoreState | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [lines, setLines] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Mirror of `lines` so addLine can return a synchronous result.
  const linesRef = useRef<CartLine[]>([]);

  // Restore persisted state after mount (avoids hydration mismatches).
  useEffect(() => {
    const saved = readStorage<CartLine[]>(STORAGE_KEYS.cart, []);
    const restored = Array.isArray(saved) ? saved.filter((l) => l && l.sku && l.quantity > 0) : [];
    linesRef.current = restored;
    setLines(restored);
    setWishlist(readStorage<string[]>(STORAGE_KEYS.wishlist, []));
    setHydrated(true);

    // Keep tabs in sync.
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEYS.cart) {
        const next = readStorage<CartLine[]>(STORAGE_KEYS.cart, []);
        linesRef.current = next;
        setLines(next);
      }
      if (e.key === STORAGE_KEYS.wishlist) setWishlist(readStorage<string[]>(STORAGE_KEYS.wishlist, []));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const commitLines = useCallback((next: CartLine[]) => {
    linesRef.current = next;
    setLines(next);
    writeStorage(STORAGE_KEYS.cart, next);
  }, []);

  const addLine = useCallback<StoreState["addLine"]>(
    (line, quantity) => {
      const current = linesRef.current;
      const existing = current.find((l) => l.sku === line.sku);
      const already = existing?.quantity ?? 0;
      const available = line.maxQuantity - already;
      if (available <= 0) {
        return { ok: false, reason: "Έχετε ήδη στο καλάθι όλα τα διαθέσιμα τεμάχια." };
      }
      const add = Math.min(quantity, available);
      const next = existing
        ? current.map((l) => (l.sku === line.sku ? { ...l, ...line, quantity: already + add } : l))
        : [...current, { ...line, quantity: add }];
      commitLines(next);
      return { ok: true, quantity: add };
    },
    [commitLines]
  );

  const setQuantity = useCallback(
    (sku: string, quantity: number) => {
      const next = linesRef.current
        .map((l) => (l.sku === sku ? { ...l, quantity: Math.max(0, Math.min(quantity, l.maxQuantity)) } : l))
        .filter((l) => l.quantity > 0);
      commitLines(next);
    },
    [commitLines]
  );

  const removeLine = useCallback(
    (sku: string) => commitLines(linesRef.current.filter((l) => l.sku !== sku)),
    [commitLines]
  );

  const clearCart = useCallback(() => commitLines([]), [commitLines]);

  const wishlistRef = useRef<string[]>([]);
  useEffect(() => {
    wishlistRef.current = wishlist;
  }, [wishlist]);

  const toggleWishlist = useCallback((productId: string) => {
    const prev = wishlistRef.current;
    const added = !prev.includes(productId);
    const next = added ? [...prev, productId] : prev.filter((id) => id !== productId);
    wishlistRef.current = next;
    setWishlist(next);
    writeStorage(STORAGE_KEYS.wishlist, next);
    return added;
  }, []);

  const notify = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 3200);
  }, []);

  const value = useMemo<StoreState>(
    () => ({
      hydrated,
      lines,
      itemCount: lines.reduce((n, l) => n + l.quantity, 0),
      subtotal: lines.reduce((n, l) => n + l.quantity * l.unitPrice, 0),
      addLine,
      setQuantity,
      removeLine,
      clearCart,
      wishlist,
      toggleWishlist,
      isWishlisted: (id: string) => wishlist.includes(id),
      cartOpen,
      openCart: () => setCartOpen(true),
      closeCart: () => setCartOpen(false),
      toast,
      notify,
    }),
    [hydrated, lines, addLine, setQuantity, removeLine, clearCart, wishlist, toggleWishlist, cartOpen, toast, notify]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreState {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}
