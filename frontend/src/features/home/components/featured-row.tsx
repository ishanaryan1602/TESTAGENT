import { ProductCard } from '@/features/products/components/product-card';
import type { Product } from '@/features/products/types';

/** Four product cards, two to a row, in the middle 40% of the page, tall like a poster. They fill the page on a phone. */
export function FeaturedRow({ products }: { products: Product[] }) {
  return (
    <section
      aria-labelledby="featured-heading"
      className="mx-auto w-full space-y-4 lg:w-[40%] lg:[&_img]:aspect-[1/3]"
    >
      <h2 id="featured-heading" className="text-sm font-medium uppercase">
        Featured
      </h2>
      <ul className="grid grid-cols-2 gap-x-1 gap-y-10">
        {products.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
