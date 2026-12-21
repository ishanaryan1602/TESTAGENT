'use client';

import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/features/cart/store';
import type { Product } from '../types';

export function ProductPurchase({ product }: { product: Product }) {
  const add = useCartStore((state) => state.add);

  return (
    <Button
      size="lg"
      className="h-14 bg-foreground text-background hover:bg-foreground/90 w-full uppercase"
      onClick={() => {
        add({ id: product.id, name: product.name, priceCents: product.priceCents });
        toast.success(`${product.name} added to your shopping bag`);
      }}
    >
      Add to bag
    </Button>
  );
}
