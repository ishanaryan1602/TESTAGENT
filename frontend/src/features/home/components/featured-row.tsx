import { ProductCard } from '@/features/products/components/product-card';
import type { Product } from '@/features/products/types';

/** Four product cards in the middle 60% of the page. They fill the page on a phone. */
export function FeaturedRow({ products }: { products: Product[] }) {
  return (
    <section aria-labelledby="featured-heading" className="mx-auto w-full space-y-4 lg:w-3/5">
      <h2 id="featured-heading" className="text-sm font-medium uppercase">
        Featured
      </h2>
      <ul className="grid grid-cols-2 gap-1 md:grid-cols-4">
        {products.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
