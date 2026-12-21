'use client';

import { AnimatePresence, m } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { cartSubtotal, useCartStore } from '@/features/cart/store';
import type { CartItem } from '@/features/cart/types';
import { formatPrice } from '@/lib/format';
import { placeOrder } from '../api';
import type { Order } from '../types';

const fade = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0 },
  transition: { duration: 0.15 },
};

export function CheckoutForm() {
  const items = useCartStore((state) => state.items);
  const hydrated = useCartStore((state) => state.hydrated);
  const [placed, setPlaced] = useState<Order | null>(null);

  // The key changes with the view, so AnimatePresence fades one view out before the next fades in.
  const view = placed
    ? { key: 'done', node: <Confirmation order={placed} /> }
    : !hydrated
      ? { key: 'loading', node: <Skeleton className="h-64 w-full max-w-lg" /> }
      : items.length === 0
        ? { key: 'empty', node: <EmptyCart /> }
        : { key: 'form', node: <OrderForm items={items} onPlaced={setPlaced} /> };

  return (
    <AnimatePresence mode="wait" initial={false}>
      <m.div key={view.key} {...fade}>
        {view.node}
      </m.div>
    </AnimatePresence>
  );
}

function EmptyCart() {
  return (
    <div className="space-y-3">
      <p className="text-muted-foreground">Your shopping bag is empty.</p>
      <Button render={<Link href="/" />} nativeButton={false} variant="outline">
        Back to the shop
      </Button>
    </div>
  );
}

function OrderForm({ items, onPlaced }: { items: CartItem[]; onPlaced: (order: Order) => void }) {
  const router = useRouter();
  const clear = useCartStore((state) => state.clear);
  const [pending, setPending] = useState(false);
  const [couponError, setCouponError] = useState<string>();

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setCouponError(undefined);

    const coupon = String(new FormData(event.currentTarget).get('coupon')).trim();
    const result = await placeOrder({
      items: items.map(({ productId, quantity }) => ({ productId, quantity })),
      ...(coupon && { couponCode: coupon }),
    });
    setPending(false);

    if (result.success) {
      clear();
      onPlaced(result.data);
      toast.success('Order placed');
      return;
    }

    if (result.error.code === 'UNAUTHORIZED') {
      router.push('/login?next=/checkout');
      return;
    }
    const couponDetail = result.error.details?.find((detail) => detail.field === 'couponCode');
    if (couponDetail) setCouponError(couponDetail.issue);
    else toast.error(result.error.message);
  }

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>Order summary</CardTitle>
        <CardDescription>The final price is worked out when you place the order.</CardDescription>
      </CardHeader>
      <form onSubmit={onSubmit} className="flex flex-col gap-(--card-spacing)">
        <CardContent className="space-y-4">
          <ul className="space-y-2 text-sm">
            {items.map((item) => (
              <li key={item.productId} className="flex justify-between gap-3">
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span>{formatPrice(item.priceCents * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <Separator />
          <div className="flex justify-between font-medium">
            <span>Subtotal</span>
            <span>{formatPrice(cartSubtotal(items))}</span>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="coupon">Coupon code (optional)</Label>
            <Input
              id="coupon"
              name="coupon"
              autoComplete="off"
              aria-invalid={couponError ? true : undefined}
              aria-describedby={couponError ? 'coupon-error' : undefined}
            />
            {couponError && (
              <p id="coupon-error" className="text-destructive text-sm">
                {couponError}
              </p>
            )}
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" disabled={pending} className="w-full">
            {pending ? 'Placing order…' : 'Place order'}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}

function Confirmation({ order }: { order: Order }) {
  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>Thank you, your order is placed</CardTitle>
        <CardDescription>Order {order.id}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>{order.subtotalLabel}</span>
        </div>
        {order.discountLabel && (
          <div className="flex justify-between">
            <span>Coupon {order.couponCode}</span>
            <span>−{order.discountLabel}</span>
          </div>
        )}
        <Separator />
        <div className="flex justify-between font-medium">
          <span>Total</span>
          <span>{order.totalLabel}</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button render={<Link href="/" />} nativeButton={false} variant="outline">
          Keep shopping
        </Button>
      </CardFooter>
    </Card>
  );
}
