'use client';

import { Minus, Plus, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useAuthStore } from '@/features/auth/store';
import { formatPrice } from '@/lib/format';
import { cartSubtotal, useCartStore } from '../store';
import type { CartItem } from '../types';

const PAYMENTS = ['Visa', 'Mastercard', 'Cash on delivery', 'UPI'] as const;

function BagLine({ item }: { item: CartItem }) {
  const setQuantity = useCartStore((state) => state.setQuantity);

  return (
    <li className="flex items-center justify-between gap-4 border-b border-white/15 py-5">
      <div className="min-w-0">
        <Link
          href={`/products/${item.productId}`}
          className="block truncate font-medium uppercase hover:underline"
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
  const user = useAuthStore((state) => state.user);

  if (!hydrated) return <Skeleton className="h-48 w-full" />;

  return (
    <div className="space-y-6">
      <p className="border border-white/15 px-6 py-4 text-sm uppercase">Free delivery above ₹999</p>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div>
          {items.length === 0 ? (
            <div className="space-y-3">
              <p className="font-semibold uppercase">Your shopping bag is empty.</p>
              {!user && <p>Sign in to save or access already saved items in your shopping bag.</p>}
            </div>
          ) : (
            <ul className="border-t border-white/15">
              {items.map((item) => (
                <BagLine key={item.productId} item={item} />
              ))}
            </ul>
          )}
        </div>

        <aside className="space-y-5">
          <p className="flex items-center justify-between uppercase">
            <span>Total</span>
            <span className="font-semibold">{formatPrice(cartSubtotal(items))}</span>
          </p>
          {items.length === 0 ? (
            <Button size="lg" disabled className="h-14 w-full uppercase">
              Continue to checkout
            </Button>
          ) : (
            <Button
              render={<Link href="/checkout" />}
              nativeButton={false}
              size="lg"
              className="bg-foreground text-background hover:bg-foreground/90 h-14 w-full uppercase"
            >
              Continue to checkout
            </Button>
          )}
          {!user && (
            <Button
              render={<Link href="/login?next=/cart" />}
              nativeButton={false}
              variant="outline"
              size="lg"
              className="h-14 w-full uppercase"
            >
              Sign in
            </Button>
          )}
          <ul className="flex flex-wrap gap-2 text-xs">
            {PAYMENTS.map((payment) => (
              <li key={payment} className="border border-white/30 px-3 py-1.5">
                {payment}
              </li>
            ))}
          </ul>
          <div className="space-y-3 text-xs">
            <p>
              Prices and delivery costs are not confirmed until you have reached the checkout. Use
              WELCOME20 there for 20% off your first order.
            </p>
            <p>7 days free returns.</p>
          </div>
          <Link href="#" className="block text-sm uppercase underline underline-offset-4">
            Delivery and return options
          </Link>
        </aside>
      </div>
    </div>
  );
}
