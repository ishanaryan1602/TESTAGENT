import { CategoryTiles } from '@/features/home/components/category-tiles';
import { Hero } from '@/features/home/components/hero';
import { MemberBanner } from '@/features/home/components/member-banner';
import { ProductSection } from '@/features/home/components/product-section';
import { fetchProducts } from '@/features/products/api';
import { categoriesOf } from '@/features/products/categories';
import { ProductGrid } from '@/features/products/components/product-grid';

const NEW_ARRIVALS = 4;

export default async function HomePage({ searchParams }: PageProps<'/'>) {
  const { category } = await searchParams;
  const selected = typeof category === 'string' ? category : undefined;
  const products = await fetchProducts();

  const shown = selected ? products.filter((product) => product.category === selected) : products;
  // The API lists the oldest first, so the newest are at the end.
  const newest = products.slice(-NEW_ARRIVALS).reverse();

  return (
    <div className="space-y-12">
      <Hero
        banners={[
          { title: 'New arrivals', href: '#new', image: products.at(-1)?.images[1] },
          { title: 'Welcome offer: 20% off', href: '/register', image: products[0]?.images[1] },
        ]}
      />
      <section id="new" aria-labelledby="new-heading" className="scroll-mt-24 space-y-4">
        <h2 id="new-heading" className="text-xl font-bold">
          New arrivals
        </h2>
        <ProductGrid products={newest} />
      </section>
      <CategoryTiles products={products} />
      <MemberBanner />
      <ProductSection products={shown} categories={categoriesOf(products)} selected={selected} />
    </div>
  );
}
