import { cn } from '@/lib/utils';
import type { Product } from '../types';
import { ProductCard } from './product-card';

/** One row of pictures to the page edges. It scrolls sideways when there are more than fit. */
export function SuggestedProducts({
  products,
  title = 'Similar items',
  wide = false,
}: {
  products: Product[];
  title?: string;
  /** Every card is 400px wide, however wide the page is. */
  wide?: boolean;
}) {
  if (products.length === 0) return null;

  return (
    <section aria-labelledby="suggested-heading" className="-mx-4 space-y-4">
      <h2 id="suggested-heading" className="px-4 text-sm font-medium uppercase">
        {title}
      </h2>
      <ul className="flex snap-x gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {products.map((product) => (
          <li
            key={product.id}
            className={cn('shrink-0 snap-start', wide ? 'w-[400px]' : 'w-[45%] md:w-1/4 lg:w-1/5')}
          >
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
