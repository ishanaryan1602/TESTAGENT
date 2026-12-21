import type { Product } from '../types';
import { ProductGrid } from './product-grid';

export function SuggestedProducts({ products }: { products: Product[] }) {
  if (products.length === 0) return null;

  return (
    <section aria-labelledby="suggested-heading" className="space-y-4">
      <h2 id="suggested-heading" className="text-xl font-bold">
        You may also like
      </h2>
      <ProductGrid products={products} />
    </section>
  );
}
