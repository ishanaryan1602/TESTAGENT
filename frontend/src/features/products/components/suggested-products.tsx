import { cn } from '@/lib/utils';
import type { Product } from '../types';
import { ProductCard } from './product-card';

/** A row of pictures to the page edges. It scrolls sideways when there are more than fit. */
export function SuggestedProducts({
  products,
  title = 'Similar items',
  wrap = false,
}: {
  products: Product[];
  title?: string;
  /** Wraps onto more rows, with cards at least 400px wide, instead of scrolling sideways. */
  wrap?: boolean;
}) {
  if (products.length === 0) return null;

  return (
    <section aria-labelledby="suggested-heading" className="-mx-4 space-y-4">
      <h2 id="suggested-heading" className="px-4 text-sm font-medium uppercase">
        {title}
      </h2>
      <ul
        className={cn(
          'gap-1',
          wrap
            ? 'grid grid-cols-[repeat(auto-fill,minmax(min(400px,100%),1fr))]'
            : 'flex snap-x overflow-x-auto',
        )}
      >
        {products.map((product) => (
          <li
            key={product.id}
            className={cn(!wrap && 'w-[45%] shrink-0 snap-start md:w-1/4 lg:w-1/5')}
          >
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
