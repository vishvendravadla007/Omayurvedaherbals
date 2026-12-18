"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  MAX_CART_QUANTITY,
  normalizeCartItems,
  type CartItem,
} from "@/lib/checkout";

const STORAGE_KEY = "om-ayurveda-cart-v1";

type CartContextValue = {
  items: CartItem[];
  count: number;
  hydrated: boolean;
  addItem: (slug: string, quantity?: number) => void;
  setQuantity: (slug: string, quantity: number) => void;
  removeItem: (slug: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function clampQuantity(quantity: number): number {
  if (!Number.isFinite(quantity)) return 1;
  return Math.min(MAX_CART_QUANTITY, Math.max(1, Math.trunc(quantity)));
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setItems(normalizeCartItems(JSON.parse(raw)));
      }
    } catch {
      // Ignore malformed or unavailable localStorage and start with an empty cart.
    }
    setHydrated(true);

    const handleStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      try {
        setItems(
          event.newValue
            ? normalizeCartItems(JSON.parse(event.newValue))
            : [],
        );
      } catch {
        setItems([]);
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage can be unavailable in private browsing; cart still works in memory.
    }
  }, [items, hydrated]);

  const addItem = useCallback((slug: string, quantity = 1) => {
    const increment = clampQuantity(quantity);
    setItems((current) => {
      const existing = current.find((item) => item.slug === slug);
      if (existing) {
        return current.map((item) =>
          item.slug === slug
            ? {
                ...item,
                quantity: Math.min(
                  MAX_CART_QUANTITY,
                  item.quantity + increment,
                ),
              }
            : item,
        );
      }
      return [...current, { slug, quantity: increment }];
    });
  }, []);

  const setQuantity = useCallback((slug: string, quantity: number) => {
    if (!Number.isFinite(quantity) || quantity <= 0) {
      setItems((current) => current.filter((item) => item.slug !== slug));
      return;
    }
    const next = clampQuantity(quantity);
    setItems((current) =>
      current.map((item) =>
        item.slug === slug ? { ...item, quantity: next } : item,
      ),
    );
  }, []);

  const removeItem = useCallback((slug: string) => {
    setItems((current) => current.filter((item) => item.slug !== slug));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      count: items.reduce((total, item) => total + item.quantity, 0),
      hydrated,
      addItem,
      setQuantity,
      removeItem,
      clearCart,
    }),
    [items, hydrated, addItem, setQuantity, removeItem, clearCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider.");
  }
  return context;
}
