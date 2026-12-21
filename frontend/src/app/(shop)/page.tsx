import { Benefits } from '@/features/home/components/benefits';
import { CategoryTiles } from '@/features/home/components/category-tiles';
import { FeaturedProducts } from '@/features/home/components/featured-products';
import { Hero } from '@/features/home/components/hero';
import { ProductSection } from '@/features/home/components/product-section';
import { fetchProducts } from '@/features/products/api';
import { ProductGrid } from '@/features/products/components/product-grid';

const NEW_ARRIVALS = 4;
const FEATURED = 4;

export default async function HomePage({ searchParams }: PageProps<'/'>) {
  const { category } = await searchParams;
  const selected = typeof category === 'string' ? category : undefined;
  const products = await fetchProducts();

  const categories = [...new Set(products.map((product) => product.category))];
  const shown = selected ? products.filter((product) => product.category === selected) : products;
  // The API lists the oldest first, so the newest are at the end.
  const newest = products.slice(-NEW_ARRIVALS).reverse();

  return (
    <div className="space-y-12">
      <Hero heroImage={products[0]?.images[1]} />
      <CategoryTiles products={products} />
      <section id="new" aria-labelledby="new-heading" className="scroll-mt-24 space-y-4">
        <h2 id="new-heading" className="text-2xl font-semibold">
          New arrivals
        </h2>
        <ProductGrid products={newest} />
      </section>
      <FeaturedProducts products={products.slice(0, FEATURED)} />
      <ProductSection products={shown} categories={categories} selected={selected} />
      <Benefits />
    </div>
  );
}
