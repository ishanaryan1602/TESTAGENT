'use client';

import { Minus, Plus } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { MAX_QUANTITY, useCartStore } from '@/features/cart/store';
import { cn } from '@/lib/utils';
import type { Product } from '../types';

export function ProductPurchase({ product }: { product: Product }) {
  const router = useRouter();
  const add = useCartStore((state) => state.add);
  const [quantity, setQuantity] = useState(1);
  // The cart has no variants yet, so the colour is only for looking at.
  const [color, setColor] = useState(product.colors[0]?.name);
  const cartProduct = { id: product.id, name: product.name, priceCents: product.priceCents };

  return (
    <div className="space-y-6">
      {product.colors.length > 0 && (
        <div className="space-y-3">
          <p className="text-sm">
            <span className="font-medium">Color:</span>{' '}
            <span className="text-muted-foreground">{color}</span>
          </p>
          <div role="radiogroup" aria-label="Color" className="flex gap-3">
            {product.colors.map((option) => (
              <button
                key={option.name}
                type="button"
                role="radio"
                aria-checked={color === option.name}
                aria-label={option.name}
                onClick={() => setColor(option.name)}
                className={cn(
                  'focus-visible:ring-ring size-8 rounded-full border-2 border-transparent p-0.5 transition-colors outline-none focus-visible:ring-2',
                  color === option.name && 'border-foreground',
                )}
              >
                <span
                  className="block size-full rounded-full ring-1 ring-black/10"
                  style={{ backgroundColor: option.hex }}
                />
              </button>
            ))}
          </div>
        </div>
      )}

      <Separator />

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
    </div>
  );
}
