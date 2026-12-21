import Link from 'next/link';
import { categoriesOf, categoryHref } from '@/features/products/categories';
import type { Product } from '@/features/products/types';

/** One tile per category, using the picture of its first product. */
export function CategoryTiles({ products }: { products: Product[] }) {
  return (
    <section aria-labelledby="categories-heading" className="space-y-4">
      <h2 id="categories-heading" className="text-xl font-bold">
        Shop by category
      </h2>
      <ul className="grid grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-6">
        {categoriesOf(products).map((category) => {
          const cover = products.find((product) => product.category === category);
          return (
            <li key={category}>
              <Link href={categoryHref(category)} className="group relative block aspect-[3/4]">
                {cover && (
                  <img
                    src={cover.imageUrl}
                    alt=""
                    loading="lazy"
                    className="size-full object-cover"
                  />
                )}
                <span className="absolute inset-0 bg-black/20" />
                <span className="absolute inset-x-3 bottom-3 text-lg font-semibold text-white group-hover:underline">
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
