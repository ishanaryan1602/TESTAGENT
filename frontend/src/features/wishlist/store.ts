import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface WishlistState {
  /** Ids of the saved products. Kept in this browser only. */
  ids: string[];
  /** False until the saved list has been read in the browser, so pages do not flash a wrong heart. */
  hydrated: boolean;
  toggle: (productId: string) => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set) => ({
      ids: [],
      hydrated: false,
      toggle: (productId) =>
        set((state) => ({
          ids: state.ids.includes(productId)
            ? state.ids.filter((id) => id !== productId)
            : [...state.ids, productId],
        })),
    }),
    {
      name: 'testagent-wishlist',
      // Read on the client after the first render, so server and browser HTML match.
      skipHydration: true,
      partialize: (state) => ({ ids: state.ids }),
    },
  ),
);
