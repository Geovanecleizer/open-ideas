import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { products } from "../data/store";

export type CartItem = {
  key: string;
  productId: string;
  color: string;
  size: string;
  quantity: number;
};
type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  addItem: (productId: string, color: string, size: string, quantity?: number) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const storageKey = "draux-chapter-001-preview-cart-v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey) || "[]");
      if (Array.isArray(stored))
        setItems(stored.filter((item) => item && typeof item.key === "string"));
    } catch {
      // Storage may be disabled in embedded or private browsers.
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(items));
    } catch {
      /* The current session's cart remains usable without persistence. */
    }
  }, [items, hydrated]);

  const addItem = (productId: string, color: string, size: string, quantity = 1) => {
    const key = `${productId}:${color}:${size}`;
    setItems((current) => {
      const existing = current.find((item) => item.key === key);
      if (existing)
        return current.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item,
        );
      return [...current, { key, productId, color, size, quantity }];
    });
    setIsOpen(true);
  };

  const updateQuantity = (key: string, quantity: number) => {
    setItems((current) =>
      current.map((item) =>
        item.key === key ? { ...item, quantity: Math.max(1, quantity) } : item,
      ),
    );
  };
  const removeItem = (key: string) =>
    setItems((current) => current.filter((item) => item.key !== key));
  const count = items.reduce((total, item) => total + item.quantity, 0);
  const subtotal = items.reduce((total, item) => {
    const product = products.find((entry) => entry.id === item.productId);
    return total + (product?.price ?? 0) * item.quantity;
  }, 0);
  const value = useMemo(
    () => ({ items, count, subtotal, addItem, updateQuantity, removeItem, isOpen, setIsOpen }),
    [items, count, subtotal, isOpen],
  );
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("useCart must be used inside CartProvider");
  return cart;
}
