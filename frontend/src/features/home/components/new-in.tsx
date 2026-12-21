import Link from 'next/link';
import type { Product } from '@/features/products/types';
import { MemberBanner } from './member-banner';

const PICTURES_PER_PRODUCT = 3;
const ROW_SIZE = 6;
const ROWS = 2;

function PictureRow({ tiles }: { tiles: { product: Product; src: string }[] }) {
  return (
    <ul className="grid grid-cols-3 md:grid-cols-6">
      {tiles.map(({ product, src }) => (
        <li key={src}>
          <Link href={`/products/${product.id}`} aria-label={product.name}>
            <img
              src={src}
              alt=""
              loading="lazy"
              className="bg-muted aspect-[4/3] w-full object-cover"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Pictures only, six to a row, with the member banner between the two rows. Each picture opens its product. */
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
      <div>
        <PictureRow tiles={tiles.slice(0, ROW_SIZE)} />
        <MemberBanner />
        <PictureRow tiles={tiles.slice(ROW_SIZE)} />
      </div>
    </section>
  );
}
