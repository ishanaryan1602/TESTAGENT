import { notFound } from 'next/navigation';
import { fetchProduct } from '@/features/products/api';
import { ProductDetail } from '@/features/products/components/product-detail';

export default async function ProductPage({ params }: PageProps<'/products/[id]'>) {
  const { id } = await params;
  const product = await fetchProduct(id);
  if (!product) notFound();

  return <ProductDetail product={product} />;
}
