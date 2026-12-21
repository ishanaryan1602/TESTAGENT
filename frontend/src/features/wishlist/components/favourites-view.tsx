'use client';

import { ProductGrid } from '@/features/products/components/product-grid';
import type { Product } from '@/features/products/types';
import { useWishlistStore } from '../store';

export function FavouritesView({ products }: { products: Product[] }) {
  const ids = useWishlistStore((state) => state.ids);
  const hydrated = useWishlistStore((state) => state.hydrated);
  if (!hydrated) return null;

  const saved = products.filter((product) => ids.includes(product.id));
  if (saved.length === 0) {
    return <p className="font-semibold uppercase">You have no favourites yet.</p>;
  }

  return <ProductGrid products={saved} />;
}
