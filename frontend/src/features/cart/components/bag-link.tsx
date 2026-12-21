'use client';

import { ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cartCount, useCartStore } from '../store';

/** The bag icon in the navbar. It opens the bag page and shows how many items are in it. */
export function BagLink() {
  const items = useCartStore((state) => state.items);
  const hydrated = useCartStore((state) => state.hydrated);
  const count = cartCount(items);

  return (
    <Button
      render={<Link href="/cart" />}
      nativeButton={false}
      variant="ghost"
      size="icon"
      className="relative"
      aria-label={hydrated && count > 0 ? `Shopping bag, ${count} items` : 'Shopping bag'}
    >
      <ShoppingBag />
      {hydrated && count > 0 && (
        <span className="bg-sale absolute top-0.5 right-0.5 flex size-4 items-center justify-center text-[0.65rem] text-white">
          {count}
        </span>
      )}
    </Button>
  );
}
