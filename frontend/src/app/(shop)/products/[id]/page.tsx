import { notFound } from 'next/navigation';
import { fetchProduct, fetchProducts } from '@/features/products/api';
import { ProductDetail } from '@/features/products/components/product-detail';
import { SuggestedProducts } from '@/features/products/components/suggested-products';

const SUGGESTED_COUNT = 4;

export default async function ProductPage({ params }: PageProps<'/products/[id]'>) {
  const { id } = await params;
  const [product, all] = await Promise.all([fetchProduct(id), fetchProducts()]);
  if (!product) notFound();

  const suggested = all.filter((other) => other.id !== product.id).slice(0, SUGGESTED_COUNT);

  return (
    <div className="space-y-12">
      {/* The pictures touch the left edge, so this cancels the padding of the main area. */}
      <div className="-mx-4 -mt-4">
        <ProductDetail product={product} />
      </div>
      <SuggestedProducts products={suggested} />
    </div>
  );
}
