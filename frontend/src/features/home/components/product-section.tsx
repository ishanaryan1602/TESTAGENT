import Link from 'next/link';
import { categoryHref } from '@/features/products/categories';
import { ProductGrid } from '@/features/products/components/product-grid';
import type { Product } from '@/features/products/types';
import { cn } from '@/lib/utils';

interface ProductSectionProps {
  products: Product[];
  categories: string[];
  selected: string | undefined;
  query: string | undefined;
}

/** Every product, with links that narrow the list to one category. */
export function ProductSection({ products, categories, selected, query }: ProductSectionProps) {
  const chip = 'border px-4 py-1.5 text-sm transition-colors';
  const active = 'bg-primary text-primary-foreground border-primary';

  return (
    <section id="products" aria-labelledby="all-heading" className="scroll-mt-24 space-y-4">
      <h2 id="all-heading" className="text-xl font-bold">
        {query ? `Results for "${query}"` : (selected ?? 'All products')}
      </h2>
      <nav aria-label="Categories" className="flex flex-wrap gap-2">
        <Link href="/#products" className={cn(chip, !selected ? active : 'hover:bg-muted')}>
          All
        </Link>
        {categories.map((category) => (
          <Link
            key={category}
            href={categoryHref(category)}
            className={cn(chip, selected === category ? active : 'hover:bg-muted')}
          >
            {category}
          </Link>
        ))}
      </nav>
      <ProductGrid products={products} />
    </section>
  );
}
