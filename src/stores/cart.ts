"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartLine, ProductSpec } from "@/types";

interface CartState {
  lines: CartLine[];
  add: (product: ProductSpec, quantity?: number) => void;
  remove: (slug: string) => void;
  setQuantity: (slug: string, quantity: number) => void;
  increment: (slug: string) => void;
  decrement: (slug: string) => void;
  clear: () => void;
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      add: (product, quantity = 1) =>
        set((state) => {
          const existing = state.lines.find((l) => l.slug === product.slug);
          if (existing) {
            return {
              lines: state.lines.map((l) =>
                l.slug === product.slug
                  ? { ...l, quantity: Math.min(l.quantity + quantity, Math.max(product.stock, 1)) }
                  : l
              ),
            };
          }
          const line: CartLine = {
            slug: product.slug,
            name: product.name,
            price: product.price,
            image: product.image,
            variant: product.variant,
            size: product.size,
            quantity: Math.min(quantity, Math.max(product.stock, 1)),
            stock: product.stock,
          };
          return { lines: [...state.lines, line] };
        }),
      remove: (slug) => set((state) => ({ lines: state.lines.filter((l) => l.slug !== slug) })),
      setQuantity: (slug, quantity) =>
        set((state) => ({
          lines: state.lines.map((l) =>
            l.slug === slug ? { ...l, quantity: Math.max(1, Math.min(quantity, Math.max(l.stock, 1))) } : l
          ),
        })),
      increment: (slug) =>
        set((state) => {
          const line = state.lines.find((l) => l.slug === slug);
          if (!line) return state;
          return {
            lines: state.lines.map((l) =>
              l.slug === slug ? { ...l, quantity: Math.min(l.quantity + 1, Math.max(l.stock, 1)) } : l
            ),
          };
        }),
      decrement: (slug) =>
        set((state) => ({
          lines: state.lines
            .map((l) => (l.slug === slug ? { ...l, quantity: l.quantity - 1 } : l))
            .filter((l) => l.quantity > 0),
        })),
      clear: () => set({ lines: [] }),
    }),
    { name: "hl-cart-v1" }
  )
);

export function cartSubtotal(lines: CartLine[]): number {
  return lines.reduce((s, l) => s + l.price * l.quantity, 0);
}

export function cartCount(lines: CartLine[]): number {
  return lines.reduce((s, l) => s + l.quantity, 0);
}
