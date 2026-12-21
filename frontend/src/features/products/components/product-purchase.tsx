'use client';

import { Minus, Plus } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { MAX_QUANTITY, useCartStore } from '@/features/cart/store';
import type { Product } from '../types';

export function ProductPurchase({ product }: { product: Product }) {
  const router = useRouter();
  const add = useCartStore((state) => state.add);
  const [quantity, setQuantity] = useState(1);
  const cartProduct = { id: product.id, name: product.name, priceCents: product.priceCents };

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <div className="flex flex-1 items-center justify-between rounded-lg border">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Decrease quantity"
            disabled={quantity <= 1}
            onClick={() => setQuantity(quantity - 1)}
          >
            <Minus />
          </Button>
          <span className="text-sm tabular-nums" aria-label="Quantity">
            {quantity}
          </span>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Increase quantity"
            disabled={quantity >= MAX_QUANTITY}
            onClick={() => setQuantity(quantity + 1)}
          >
            <Plus />
          </Button>
        </div>
        <Button
          variant="secondary"
          onClick={() => {
            add(cartProduct, quantity);
            toast.success(`${product.name} added to your cart`);
          }}
        >
          Add to cart
        </Button>
      </div>
      <Button
        className="w-full"
        onClick={() => {
          add(cartProduct, quantity);
          router.push('/checkout');
        }}
      >
        Buy it now
      </Button>
    </div>
  );
}
