'use client';

import { Minus, Plus, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useAuthStore } from '@/features/auth/store';
import type { Product } from '@/features/products/types';
import { WishlistButton } from '@/features/wishlist/components/wishlist-button';
import { formatPrice } from '@/lib/format';
import { cartSubtotal, useCartStore } from '../store';
import type { CartItem } from '../types';

const PAYMENTS = ['Visa', 'Mastercard', 'Cash on delivery', 'UPI'] as const;

function BagLine({ item, image }: { item: CartItem; image: string | undefined }) {
  const setQuantity = useCartStore((state) => state.setQuantity);

  return (
    <li className="flex gap-4 py-3">
      <div className="relative w-[171px] shrink-0">
        <Link href={`/products/${item.productId}`} aria-label={item.name}>
          {image ? (
            <img src={image} alt="" className="bg-muted h-72 w-full object-cover" />
          ) : (
            <div className="bg-muted h-72 w-full" />
          )}
        </Link>
        <WishlistButton
          productId={item.productId}
          name={item.name}
          className="absolute top-0 right-0 text-white"
        />
      </div>
      <div className="min-w-0 space-y-4 text-xs">
        <div className="space-y-0.5">
          <p>TESTAGENT</p>
          <Link
            href={`/products/${item.productId}`}
            className="block text-sm uppercase hover:underline"
          >
            {item.name}
          </Link>
          <p className="text-sm font-semibold">{formatPrice(item.priceCents)}</p>
        </div>
        <dl className="grid grid-cols-[auto_1fr] gap-x-4">
          <dt>Quantity</dt>
          <dd>{item.quantity}</dd>
          <dt>Total</dt>
          <dd className="font-semibold">{formatPrice(item.priceCents * item.quantity)}</dd>
        </dl>
        <div className="inline-flex h-14 items-center gap-2 border px-2">
          <Button
            variant="ghost"
            size="icon"
            aria-label={item.quantity === 1 ? `Remove ${item.name}` : `Remove one ${item.name}`}
            onClick={() => setQuantity(item.productId, item.quantity - 1)}
          >
            {item.quantity === 1 ? <Trash2 /> : <Minus />}
          </Button>
          <span className="w-8 text-center text-sm tabular-nums" aria-label="Quantity">
            {item.quantity}
          </span>
          <Button
            variant="ghost"
            size="icon"
            aria-label={`Add one ${item.name}`}
            onClick={() => setQuantity(item.productId, item.quantity + 1)}
          >
            <Plus />
          </Button>
        </div>
      </div>
    </li>
  );
}

export function BagView({ products }: { products: Product[] }) {
  const items = useCartStore((state) => state.items);
  const hydrated = useCartStore((state) => state.hydrated);
  const user = useAuthStore((state) => state.user);

  if (!hydrated) return <Skeleton className="h-48 w-full" />;

  return (
    <div className="space-y-6">
      <p className="border px-6 py-4 text-sm uppercase">Free delivery above ₹999</p>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,3.5fr)_minmax(0,1fr)]">
        <div>
          {items.length === 0 ? (
            <div className="space-y-3">
              <p className="font-semibold uppercase">Your shopping bag is empty.</p>
              {!user && <p>Sign in to save or access already saved items in your shopping bag.</p>}
            </div>
          ) : (
            <ul>
              {items.map((item) => (
                <BagLine
                  key={item.productId}
                  item={item}
                  image={products.find((product) => product.id === item.productId)?.images[0]}
                />
              ))}
            </ul>
          )}
        </div>

        <aside className="space-y-8">
          <div className="space-y-4">
            <p className="flex items-center justify-between">
              <span className="uppercase">Discounts</span>
              <Link href="/checkout" className="uppercase underline underline-offset-4">
                Add
              </Link>
            </p>
            <p className="flex items-center justify-between text-sm">
              <span>Order value</span>
              <span className="font-semibold">{formatPrice(cartSubtotal(items))}</span>
            </p>
          </div>
          <p className="flex items-center justify-between text-lg">
            <span className="uppercase">Total</span>
            <span className="font-semibold">{formatPrice(cartSubtotal(items))}</span>
          </p>
          <div className="space-y-4">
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
          </div>
          <ul className="flex flex-wrap gap-2 text-xs">
            {PAYMENTS.map((payment) => (
              <li key={payment} className="border px-3 py-1.5">
                {payment}
              </li>
            ))}
          </ul>
          <div className="space-y-4 text-xs">
            <p>
              Prices and delivery costs are not confirmed until you have reached the checkout. Use
              WELCOME20 there for 20% off your first order.
            </p>
            <p>
              7 days free returns. Read more about our{' '}
              <Link href="#" className="underline underline-offset-2">
                return and refund policy
              </Link>
              .
            </p>
            <p>
              Need help? Please contact{' '}
              <Link href="#" className="underline underline-offset-2">
                Customer Support
              </Link>
              .
            </p>
          </div>
          <Link href="#" className="block text-sm uppercase underline underline-offset-4">
            Delivery and return options
          </Link>
        </aside>
      </div>
    </div>
  );
}
