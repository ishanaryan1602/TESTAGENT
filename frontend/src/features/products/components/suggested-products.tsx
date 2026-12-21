import type { Product } from '../types';
import { ProductCard } from './product-card';

export function SuggestedProducts({ products }: { products: Product[] }) {
  if (products.length === 0) return null;

  return (
    <section aria-labelledby="suggested-heading" className="space-y-4">
      <h2 id="suggested-heading" className="text-xl font-semibold">
        You may also like
      </h2>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 2xl:grid-cols-5">
        {products.map((product) => (
          <li key={product.id} className="h-full">
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
