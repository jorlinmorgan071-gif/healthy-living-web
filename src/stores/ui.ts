"use client";

import { create } from "zustand";
import type { ProductSpec } from "@/types";

type ModalKind = null | "cart" | "wishlist" | "search" | "checkout" | "product" | "mobile-menu";

interface UIState {
  modal: ModalKind;
  product: ProductSpec | null; // product shown in detail modal
  toastId: number;
  openCart: () => void;
  openWishlist: () => void;
  openSearch: () => void;
  openCheckout: () => void;
  openProduct: (p: ProductSpec) => void;
  closeModal: () => void;
}

export const useUI = create<UIState>((set) => ({
  modal: null,
  product: null,
  toastId: 0,
  openCart: () => set({ modal: "cart" }),
  openWishlist: () => set({ modal: "wishlist" }),
  openSearch: () => set({ modal: "search" }),
  openCheckout: () => set({ modal: "checkout" }),
  openProduct: (p) => set({ modal: "product", product: p }),
  closeModal: () => set({ modal: null, product: null }),
}));
