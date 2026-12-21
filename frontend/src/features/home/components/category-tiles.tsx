import Link from 'next/link';
import type { Product } from '@/features/products/types';

/** One tile per category, using the picture of its first product. */
export function CategoryTiles({ products }: { products: Product[] }) {
  const categories = [...new Set(products.map((product) => product.category))];

  return (
    <section aria-labelledby="categories-heading" className="space-y-4">
      <h2 id="categories-heading" className="text-2xl font-semibold">
        Shop by category
      </h2>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {categories.map((category) => {
          const cover = products.find((product) => product.category === category);
          return (
            <li key={category}>
              <Link
                href={`/?category=${encodeURIComponent(category)}#products`}
                className="group relative block aspect-[4/3] overflow-hidden rounded-xl"
              >
                {cover && (
                  <img
                    src={cover.imageUrl}
                    alt=""
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                )}
                <span className="absolute inset-0 bg-black/40" />
                <span className="absolute inset-x-3 bottom-3 font-medium text-white">
                  {category}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
