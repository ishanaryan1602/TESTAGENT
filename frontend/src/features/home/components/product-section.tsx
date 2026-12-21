import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ProductGrid } from '@/features/products/components/product-grid';
import type { Product } from '@/features/products/types';

interface ProductSectionProps {
  products: Product[];
  categories: string[];
  selected: string | undefined;
}

/** Every product, with links that narrow the list to one category. */
export function ProductSection({ products, categories, selected }: ProductSectionProps) {
  const chip = 'rounded-full border px-4 py-1.5 text-sm transition-colors';

  return (
    <section id="products" aria-labelledby="all-heading" className="scroll-mt-24 space-y-4">
      <h2 id="all-heading" className="text-2xl font-semibold">
        {selected ?? 'All products'}
      </h2>
      <nav aria-label="Categories" className="flex flex-wrap gap-2">
        <Link
          href="/#products"
          className={cn(chip, !selected ? 'bg-primary text-primary-foreground' : 'hover:bg-muted')}
        >
          All
        </Link>
        {categories.map((category) => (
          <Link
            key={category}
            href={`/?category=${encodeURIComponent(category)}#products`}
            className={cn(
              chip,
              selected === category ? 'bg-primary text-primary-foreground' : 'hover:bg-muted',
            )}
          >
            {category}
          </Link>
        ))}
      </nav>
      <ProductGrid products={products} />
    </section>
  );
}
