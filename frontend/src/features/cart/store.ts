import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, CartProduct } from './types';

// The API accepts at most 99 of one product per order.
export const MAX_QUANTITY = 99;

export const cartCount = (items: CartItem[]): number =>
  items.reduce((total, item) => total + item.quantity, 0);

/** An estimate for display. The API prices the order again from the catalogue. */
export const cartSubtotal = (items: CartItem[]): number =>
  items.reduce((total, item) => total + item.priceCents * item.quantity, 0);

interface CartState {
  items: CartItem[];
  /** False until the saved cart has been read in the browser, so pages do not flash an empty cart. */
  hydrated: boolean;
  add: (product: CartProduct, quantity?: number) => void;
  setQuantity: (productId: string, quantity: number) => void;
  remove: (productId: string) => void;
  clear: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      hydrated: false,
      add: (product, quantity = 1) =>
        set((state) => {
          const existing = state.items.find((item) => item.productId === product.id);
          if (!existing) {
            const item = {
              productId: product.id,
              name: product.name,
              priceCents: product.priceCents,
              quantity: Math.min(quantity, MAX_QUANTITY),
            };
            return { items: [...state.items, item] };
          }
          return {
            items: state.items.map((item) =>
              item.productId === product.id
                ? { ...item, quantity: Math.min(item.quantity + quantity, MAX_QUANTITY) }
                : item,
            ),
          };
        }),
      setQuantity: (productId, quantity) =>
        set((state) => ({
          items:
            quantity < 1
              ? state.items.filter((item) => item.productId !== productId)
              : state.items.map((item) =>
                  item.productId === productId
                    ? { ...item, quantity: Math.min(quantity, MAX_QUANTITY) }
                    : item,
                ),
        })),
      remove: (productId) =>
        set((state) => ({ items: state.items.filter((item) => item.productId !== productId) })),
      clear: () => set({ items: [] }),
    }),
    {
      name: 'testagent-cart',
      // Read on the client after the first render, so server and browser HTML match.
      skipHydration: true,
      partialize: (state) => ({ items: state.items }),
    },
  ),
);
