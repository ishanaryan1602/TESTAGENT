'use client';

import { Minus, Plus, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { formatPrice } from '@/lib/format';
import { cartSubtotal, useCartStore } from '../store';
import type { CartItem } from '../types';

function BagLine({ item }: { item: CartItem }) {
  const setQuantity = useCartStore((state) => state.setQuantity);

  return (
    <li className="flex items-center justify-between gap-4 border-b border-white/15 py-5">
      <div className="min-w-0">
        <Link
          href={`/products/${item.productId}`}
          className="block truncate font-medium hover:underline"
        >
          {item.name}
        </Link>
        <p className="text-foreground/60 text-sm">{formatPrice(item.priceCents)}</p>
      </div>
      <div className="flex items-center gap-1">
        <Button
          variant="outline"
          size="icon-sm"
          aria-label={item.quantity === 1 ? `Remove ${item.name}` : `Remove one ${item.name}`}
          onClick={() => setQuantity(item.productId, item.quantity - 1)}
        >
          {item.quantity === 1 ? <Trash2 /> : <Minus />}
        </Button>
        <span className="w-8 text-center text-sm tabular-nums" aria-label="Quantity">
          {item.quantity}
        </span>
        <Button
          variant="outline"
          size="icon-sm"
          aria-label={`Add one ${item.name}`}
          onClick={() => setQuantity(item.productId, item.quantity + 1)}
        >
          <Plus />
        </Button>
      </div>
      <p className="w-24 text-right font-medium">{formatPrice(item.priceCents * item.quantity)}</p>
    </li>
  );
}

export function BagView() {
  const items = useCartStore((state) => state.items);
  const hydrated = useCartStore((state) => state.hydrated);

  if (!hydrated) return <Skeleton className="h-48 w-full" />;

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <div>
        {items.length === 0 ? (
          <p className="text-foreground/60 border-y border-white/15 py-6">
            Your shopping bag is empty.
          </p>
        ) : (
          <ul className="border-t border-white/15">
            {items.map((item) => (
              <BagLine key={item.productId} item={item} />
            ))}
          </ul>
        )}
      </div>

      <aside className="space-y-6">
        <p className="flex items-center justify-between font-semibold uppercase">
          <span>Total</span>
          <span>{formatPrice(cartSubtotal(items))}</span>
        </p>
        <Button
          render={<Link href="/checkout" />}
          nativeButton={false}
          size="lg"
          className="bg-foreground text-background hover:bg-foreground/90 w-full uppercase"
          disabled={items.length === 0}
        >
          Continue to checkout
        </Button>
        <div className="text-foreground/60 space-y-2 text-xs">
          <p>
            Prices and delivery costs are confirmed at checkout. Use WELCOME20 there for 20% off
            your first order.
          </p>
          <p>Free delivery above ₹999. Free returns within 7 days.</p>
        </div>
      </aside>
    </div>
  );
}
