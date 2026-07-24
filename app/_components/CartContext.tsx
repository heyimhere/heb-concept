"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

// The cart holds skill names (matching SkillProduct.name in data.ts).
// It starts with the React skill already "in the cart" as an easter-egg.
const INITIAL_CART = ["React & Next.js"];

type CartContextValue = {
  items: string[];
  count: number;
  has: (name: string) => boolean;
  add: (name: string) => void;
  remove: (name: string) => void;
  toggle: (name: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<string[]>(INITIAL_CART);

  const add = useCallback(
    (name: string) =>
      setItems((prev) => (prev.includes(name) ? prev : [...prev, name])),
    [],
  );
  const remove = useCallback(
    (name: string) => setItems((prev) => prev.filter((n) => n !== name)),
    [],
  );
  const toggle = useCallback(
    (name: string) =>
      setItems((prev) =>
        prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name],
      ),
    [],
  );
  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      count: items.length,
      has: (name) => items.includes(name),
      add,
      remove,
      toggle,
      clear,
    }),
    [items, add, remove, toggle, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
