import { BagView } from '@/features/cart/components/bag-view';

export default function CartPage() {
  return (
    // Dark like the navbar. The negative margins cancel the padding of the main area and the footer gap.
    <div className="dark bg-background text-foreground -mx-4 -mt-4 -mb-20 min-h-[70vh] space-y-10 px-4 py-10 md:px-6">
      <h1 className="text-5xl font-extrabold uppercase md:text-7xl">Shopping bag</h1>
      <BagView />
    </div>
  );
}
