import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ProductTile } from '@/features/products/components/product-tile';
import type { Product } from '@/features/products/types';

/** A banner next to four coloured tiles. */
export function FeaturedProducts({ products }: { products: Product[] }) {
  if (products.length === 0) return null;

  return (
    <section aria-labelledby="featured-heading" className="space-y-4">
      <h2 id="featured-heading" className="text-2xl font-semibold">
        Featured products
      </h2>
      <div className="grid gap-4 lg:grid-cols-4">
        <div className="bg-promo text-promo-foreground flex min-h-64 flex-col justify-between gap-6 rounded-2xl p-8 lg:col-span-2 lg:row-span-2">
          <div className="space-y-3">
            <h3 className="text-3xl leading-tight font-extrabold">Fresh picks for everyday life</h3>
            <p>Clothes, bags, shoes and gadgets that earn their place in your day.</p>
          </div>
          <Button render={<Link href="#products" />} nativeButton={false} className="w-fit">
            Browse everything
          </Button>
        </div>
        {products.map((product, index) => (
          <ProductTile key={product.id} product={product} index={index} />
        ))}
      </div>
    </section>
  );
}
