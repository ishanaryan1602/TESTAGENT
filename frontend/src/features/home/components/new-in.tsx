import Link from 'next/link';
import type { Product } from '@/features/products/types';

const PICTURES_PER_PRODUCT = 2;
const ROW_SIZE = 6;
const ROWS = 2;

/** Pictures only, six to a row. Each picture opens its product. */
export function NewIn({ products }: { products: Product[] }) {
  const tiles = products
    .flatMap((product) =>
      product.images.slice(0, PICTURES_PER_PRODUCT).map((src) => ({ product, src })),
    )
    .slice(0, ROW_SIZE * ROWS);

  return (
    <section id="new" aria-labelledby="new-in-heading" className="scroll-mt-16 space-y-4">
      <h2 id="new-in-heading" className="px-4 text-sm font-medium uppercase">
        New in
      </h2>
      <ul className="grid grid-cols-3 gap-1 md:grid-cols-6">
        {tiles.map(({ product, src }) => (
          <li key={src}>
            <Link href={`/products/${product.id}`} aria-label={product.name}>
              <img
                src={src}
                alt=""
                loading="lazy"
                className="bg-muted aspect-[3/4] w-full object-cover"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
