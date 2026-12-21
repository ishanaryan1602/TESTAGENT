import { BagView } from '@/features/cart/components/bag-view';

export default function CartPage() {
  return (
    <div className="space-y-10 py-6">
      <h1 className="text-5xl font-extrabold uppercase md:text-7xl">Shopping bag</h1>
      <BagView />
    </div>
  );
}
