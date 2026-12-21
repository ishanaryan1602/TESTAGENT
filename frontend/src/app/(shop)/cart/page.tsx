import Link from 'next/link';
import { BagView } from '@/features/cart/components/bag-view';
import { fetchProducts } from '@/features/products/api';
import { SuggestedProducts } from '@/features/products/components/suggested-products';

export default async function CartPage() {
  const products = await fetchProducts();

  return (
    <div className="space-y-10 py-6">
      <h1 className="text-5xl font-extrabold uppercase md:text-7xl">Shopping bag</h1>
      <BagView products={products} />
      <SuggestedProducts products={products} title="You may also like" wrap />
      <nav aria-label="Breadcrumb" className="text-foreground/60 text-sm uppercase">
        <Link href="/" className="hover:text-foreground">
          Home
        </Link>
        {' / '}
        <span className="text-foreground">Shopping bag</span>
      </nav>
    </div>
  );
}
