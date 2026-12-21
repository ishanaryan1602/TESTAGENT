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
      {/* Empty space first, so the row starts well below the bag. */}
      <div className="pt-[300px]">
        <SuggestedProducts products={products} title="You may also like" wide />
      </div>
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
