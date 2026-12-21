'use client';

import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { useCartStore } from '../store';
import type { CartProduct } from '../types';

export function AddToCartButton({
  product,
  className,
}: {
  product: CartProduct;
  className?: string;
}) {
  const add = useCartStore((state) => state.add);

  return (
    <Button
      variant="outline"
      className={className}
      onClick={() => {
        add(product);
        toast.success(`${product.name} added to your shopping bag`);
      }}
    >
      Add
    </Button>
  );
}
