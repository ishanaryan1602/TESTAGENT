'use client';

import { AnimatePresence, m } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Skeleton } from '@/components/ui/skeleton';
import { formatPrice } from '@/lib/format';
import { cartCount, cartSubtotal, useCartStore } from '../store';
import type { CartItem } from '../types';

function CartLine({ item }: { item: CartItem }) {
  const setQuantity = useCartStore((state) => state.setQuantity);

  return (
    <m.li
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      className="flex items-center justify-between gap-3 py-3"
    >
      <div className="min-w-0">
        <p className="truncate text-sm font-medium">{item.name}</p>
        <p className="text-muted-foreground text-sm">{formatPrice(item.priceCents)}</p>
      </div>
      <div className="flex items-center gap-1">
        <Button
          variant="outline"
          size="icon-sm"
          aria-label={`Remove one ${item.name}`}
          onClick={() => setQuantity(item.productId, item.quantity - 1)}
        >
          {item.quantity === 1 ? <Trash2 /> : <Minus />}
        </Button>
        <span className="w-6 text-center text-sm tabular-nums" aria-label="Quantity">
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
    </m.li>
  );
}

export function CartSheet() {
  const [open, setOpen] = useState(false);
  const items = useCartStore((state) => state.items);
  const hydrated = useCartStore((state) => state.hydrated);
  const count = cartCount(items);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button variant="ghost" size="icon" className="relative" aria-label="Open shopping bag" />
        }
      >
        <ShoppingBag />
        {hydrated && count > 0 && (
          <Badge className="absolute -top-1 -right-1 h-4 min-w-4 px-1 text-[0.65rem]">
            {count}
          </Badge>
        )}
      </SheetTrigger>
      <SheetContent side="right" className="flex w-full flex-col sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Shopping bag</SheetTitle>
          <SheetDescription>
            {hydrated ? `${count} item${count === 1 ? '' : 's'}` : 'Loading'}
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-4">
          {!hydrated ? (
            <div className="space-y-3 py-3">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          ) : items.length === 0 ? (
            <p className="text-muted-foreground py-6 text-sm">Your shopping bag is empty.</p>
          ) : (
            <ul className="divide-border divide-y">
              <AnimatePresence initial={false}>
                {items.map((item) => (
                  <CartLine key={item.productId} item={item} />
                ))}
              </AnimatePresence>
            </ul>
          )}
        </div>

        {hydrated && items.length > 0 && (
          <SheetFooter>
            <div className="flex items-center justify-between text-sm font-medium">
              <span>Subtotal</span>
              <span>{formatPrice(cartSubtotal(items))}</span>
            </div>
            <Button
              render={<Link href="/checkout" />}
              nativeButton={false}
              onClick={() => setOpen(false)}
            >
              Continue to checkout
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
