import { ProductGrid } from '@/features/products/components/product-grid';
import { fetchProducts } from '@/features/products/api';

export default async function HomePage() {
  const products = await fetchProducts();

  return (
    <section className="space-y-4">
      <h1 className="text-xl font-semibold">Shop</h1>
      <ProductGrid products={products} />
    </section>
  );
}
