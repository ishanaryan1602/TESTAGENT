'use client';

import { ProductCard } from '@/features/products/components/product-card';
import { ProductPurchase } from '@/features/products/components/product-purchase';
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

  return (
    <div className="space-y-4">
      <p className="text-sm uppercase">
        {saved.length} {saved.length === 1 ? 'item' : 'items'}
      </p>
      <ul className="grid grid-cols-2 gap-x-1 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
        {saved.map((product) => (
          <li key={product.id} className="space-y-3">
            <ProductCard product={product} />
            <ProductPurchase product={product} outline />
          </li>
        ))}
      </ul>
    </div>
  );
}
