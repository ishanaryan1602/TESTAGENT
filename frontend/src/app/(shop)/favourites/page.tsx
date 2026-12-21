import { fetchProducts } from '@/features/products/api';
import { FavouritesView } from '@/features/wishlist/components/favourites-view';

export default async function FavouritesPage() {
  const products = await fetchProducts();

  return (
    <div className="space-y-10 py-6">
      <h1 className="text-5xl font-extrabold uppercase md:text-7xl">Favourites</h1>
      <FavouritesView products={products} />
    </div>
  );
}
