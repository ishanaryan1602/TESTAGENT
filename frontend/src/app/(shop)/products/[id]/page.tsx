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
      <ProductDetail product={product} />
      <SuggestedProducts products={suggested} />
    </div>
  );
}
