import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { AddToCartButton } from '@/features/cart/components/add-to-cart-button';
import { cn } from '@/lib/utils';
import type { Product } from '../types';

// Spelled out so Tailwind can see every class name.
const TINTS = ['bg-tint-1', 'bg-tint-2', 'bg-tint-3', 'bg-tint-4', 'bg-tint-5'] as const;

/** A product on a soft coloured background. The colour follows the position in the list. */
export function ProductTile({ product, index }: { product: Product; index: number }) {
  return (
    <div
      className={cn(
        'text-tint-foreground animate-in fade-in flex h-full flex-col gap-3 rounded-2xl p-4 duration-300',
        TINTS[index % TINTS.length],
      )}
    >
      <div className="space-y-1">
        <Link href={`/products/${product.id}`} className="block font-medium hover:underline">
          {product.name}
        </Link>
        <p className="flex flex-wrap items-baseline gap-2">
          <span className="text-lg font-semibold">{product.priceLabel}</span>
          {product.compareAtPriceLabel && (
            <s className="text-sm opacity-60">{product.compareAtPriceLabel}</s>
          )}
        </p>
      </div>
      <Link href={`/products/${product.id}`} aria-label={product.name} className="relative block">
        <img
          src={product.imageUrl}
          alt=""
          loading="lazy"
          className="aspect-[4/3] w-full rounded-xl object-cover"
        />
        {product.discountPercent !== null && (
          <Badge variant="destructive" className="absolute start-2 top-2">
            Sale -{product.discountPercent}%
          </Badge>
        )}
      </Link>
      <AddToCartButton
        className="mt-auto w-full"
        product={{ id: product.id, name: product.name, priceCents: product.priceCents }}
      />
    </div>
  );
}
