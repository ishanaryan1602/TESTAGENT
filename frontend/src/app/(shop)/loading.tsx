import { ProductGridSkeleton } from '@/features/products/components/product-grid-skeleton';

export default function Loading() {
  return (
    <section className="space-y-4">
      <h1 className="text-xl font-semibold">Shop</h1>
      <ProductGridSkeleton />
    </section>
  );
}
