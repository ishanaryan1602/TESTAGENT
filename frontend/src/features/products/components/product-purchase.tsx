'use client';

import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/features/cart/store';
import { cn } from '@/lib/utils';
import type { Product } from '../types';

/** `outline` is the quieter button under a card, such as on the favourites page. */
export function ProductPurchase({
  product,
  outline = false,
}: {
  product: Product;
  outline?: boolean;
}) {
  const add = useCartStore((state) => state.add);

  return (
    <Button
      size="lg"
      variant={outline ? 'outline' : 'default'}
      className={cn(
        'w-full uppercase',
        outline ? 'h-12' : 'bg-foreground text-background hover:bg-foreground/90 h-14',
      )}
      onClick={() => {
        add({ id: product.id, name: product.name, priceCents: product.priceCents });
        toast.success(`${product.name} added to your shopping bag`);
      }}
    >
      {outline ? 'Add' : 'Add to bag'}
    </Button>
  );
}
