import { DuoBanner } from '@/features/home/components/duo-banner';
import { FeaturedRow } from '@/features/home/components/featured-row';
import { Hero } from '@/features/home/components/hero';
import { NewIn } from '@/features/home/components/new-in';
import { ProductSection } from '@/features/home/components/product-section';
import { fetchProducts } from '@/features/products/api';
import { categoriesOf, categoryHref } from '@/features/products/categories';
import { matchesQuery } from '@/features/products/search';

const FEATURED = 4;

export default async function HomePage({ searchParams }: PageProps<'/'>) {
  const { category, q } = await searchParams;
  const selected = typeof category === 'string' ? category : undefined;
  const query = typeof q === 'string' ? q : undefined;
  const products = await fetchProducts();
  const categories = categoriesOf(products);

  // A category or a search shows the matching products, not the home page.
  if (selected || query) {
    const shown = products
      .filter((product) => !selected || product.category === selected)
      .filter((product) => !query || matchesQuery(product, query));

    return (
      <ProductSection products={shown} categories={categories} selected={selected} query={query} />
    );
  }

  const coverOf = (category: string) => products.find((p) => p.category === category)?.images[1];
  const [first = '', second = ''] = categories;

  return (
    // The pictures run to the edges of the page, so they cancel the padding of the main area.
    <div className="-mx-4 -mt-4 space-y-12">
      <div className="space-y-1">
        <Hero
          banners={[
            {
              title: 'New arrivals',
              caption: 'Shop the latest styles',
              href: '#new',
              image: products.at(-1)?.images[1],
            },
            {
              title: '20% off',
              caption: 'Become a member and save on your first order',
              href: '/register',
              image: products[0]?.images[1],
            },
          ]}
        />
        <DuoBanner
          tiles={[
            { title: first, href: categoryHref(first), image: coverOf(first) },
            { title: second, href: categoryHref(second), image: coverOf(second) },
          ]}
        />
      </div>
      <NewIn products={products} />
      <div className="px-4">
        <FeaturedRow products={products.slice(0, FEATURED)} />
      </div>
    </div>
  );
}
