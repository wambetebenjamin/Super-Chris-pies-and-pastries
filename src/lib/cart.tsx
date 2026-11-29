"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

type CartLine = { name: string; quantity: number };
type CartContextValue = {
  items: CartLine[];
  count: number;
  addItem: (name: string) => void;
  removeItem: (name: string) => void;
  setQuantity: (name: string, quantity: number) => void;
  clearCart: () => void;
};

const CART_STORAGE_KEY = "super-chris-cart-v1";
const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as CartLine[];
        if (Array.isArray(parsed)) {
          setItems(parsed.filter((line) => typeof line.name === "string" && line.name && Number.isInteger(line.quantity) && line.quantity > 0));
        }
      }
    } catch {
      window.localStorage.removeItem(CART_STORAGE_KEY);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items, ready]);

  const value = useMemo<CartContextValue>(() => ({
    items,
    count: items.reduce((sum, line) => sum + line.quantity, 0),
    addItem: (name) => setItems((current) => {
      const found = current.find((line) => line.name === name);
      return found
        ? current.map((line) => line.name === name ? { ...line, quantity: line.quantity + 1 } : line)
        : [...current, { name, quantity: 1 }];
    }),
    removeItem: (name) => setItems((current) => current.filter((line) => line.name !== name)),
    setQuantity: (name, quantity) => setItems((current) => {
      if (quantity <= 0) return current.filter((line) => line.name !== name);
      return current.map((line) => line.name === name ? { ...line, quantity: Math.floor(quantity) } : line);
    }),
    clearCart: () => setItems([]),
  }), [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used within CartProvider");
  return value;
}
