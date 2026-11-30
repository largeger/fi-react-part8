import { create } from "zustand";
import type { Product } from "../../../shared/types/product";

export type CartItem = {
  productId: number;
  name: string;
  price: number;
  quantity: number;
  emoji?: string;
};

type CartState = {
  items: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: number) => void;
  clear: () => void;
};

export const useCartStore = create<CartState>((set) => ({
  items: [],
  addItem: (product) =>
    set((state) => {
      const existing = state.items.find((item) => item.productId === product.id);
      if (existing) {
        return {
          items: state.items.map((item) =>
            item.productId === product.id ? { ...item, quantity: item.quantity + 1 } : item
          ),
        };
      }
      return {
        items: [
          ...state.items,
          {
            productId: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            emoji: product.emoji,
          },
        ],
      };
    }),
  removeItem: (productId) =>
    set((state) => ({ items: state.items.filter((item) => item.productId !== productId) })),
  clear: () => set({ items: [] }),
}));

// Summen sind abgeleitete Werte (reine Funktionen)
export function calculateCart(items: CartItem[]) {
  return {
    totalItems: items.reduce((sum, item) => sum + item.quantity, 0),
    totalPrice: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
  };
}

export function applyDiscount(totalPrice: number, discountPercent: number): number {
  if (discountPercent <= 0 || discountPercent > 100 || !Number.isFinite(discountPercent)) {
    return totalPrice;
  }
  const discountAmount = (totalPrice * discountPercent) / 100;
  return Math.max(0, totalPrice - discountAmount);
}
