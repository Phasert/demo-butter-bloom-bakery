"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { CupcakeConfig } from "../custom";

export interface CartLine {
  key: string;
  kind: "product" | "custom";
  slug: string;
  name: string;
  variantId: string;
  variantLabel: string;
  unitPrice: number;
  qty: number;
  image?: string;
  config?: CupcakeConfig;
  details?: { label: string; value: string }[];
}

export interface OrderSummary {
  id: string;
  placedAt: string;
  name: string;
  email: string;
  fulfilment: "pickup" | "delivery";
  date: string;
  slot: string;
  lines: CartLine[];
  subtotal: number;
  delivery: number;
  total: number;
}

interface CartState {
  lines: CartLine[];
  favourites: string[];
  lastOrder: OrderSummary | null;
  add: (line: Omit<CartLine, "qty">, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  toggleFavourite: (slug: string) => void;
  placeOrder: (order: OrderSummary) => void;
}

export const DELIVERY_FEE = 45;
export const FREE_DELIVERY_FROM = 400;

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      favourites: [],
      lastOrder: null,
      add: (line, qty = 1) =>
        set((s) => {
          const existing = s.lines.find((l) => l.key === line.key);
          if (existing) {
            return {
              lines: s.lines.map((l) => (l.key === line.key ? { ...l, qty: Math.min(99, l.qty + qty) } : l)),
            };
          }
          return { lines: [...s.lines, { ...line, qty }] };
        }),
      setQty: (key, qty) =>
        set((s) => ({
          lines: qty <= 0 ? s.lines.filter((l) => l.key !== key) : s.lines.map((l) => (l.key === key ? { ...l, qty: Math.min(99, qty) } : l)),
        })),
      remove: (key) => set((s) => ({ lines: s.lines.filter((l) => l.key !== key) })),
      clear: () => set({ lines: [] }),
      toggleFavourite: (slug) =>
        set((s) => ({
          favourites: s.favourites.includes(slug) ? s.favourites.filter((f) => f !== slug) : [...s.favourites, slug],
        })),
      placeOrder: (order) => set({ lastOrder: order, lines: [] }),
    }),
    {
      name: "butter-bloom-cart",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    },
  ),
);

export function cartTotals(lines: CartLine[], fulfilment: "pickup" | "delivery" = "pickup") {
  const subtotal = lines.reduce((s, l) => s + l.unitPrice * l.qty, 0);
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const delivery = fulfilment === "delivery" && subtotal > 0 && subtotal < FREE_DELIVERY_FROM ? DELIVERY_FEE : 0;
  return { subtotal, count, delivery, total: subtotal + delivery };
}

interface UiState {
  cartOpen: boolean;
  toast: { id: number; title: string; detail?: string } | null;
  openCart: () => void;
  closeCart: () => void;
  notify: (title: string, detail?: string) => void;
  dismiss: () => void;
}

export const useUi = create<UiState>()((set) => ({
  cartOpen: false,
  toast: null,
  openCart: () => set({ cartOpen: true }),
  closeCart: () => set({ cartOpen: false }),
  notify: (title, detail) => set({ toast: { id: Date.now(), title, detail } }),
  dismiss: () => set({ toast: null }),
}));
