import Link from 'next/link';
import { AddToCartButton } from '@/features/cart/components/add-to-cart-button';
import type { Product } from '../types';

export function ProductCard({ product }: { product: Product }) {
  const href = `/products/${product.id}`;
  const colourCount = product.colors.length;

  return (
    // Fades in with CSS, so there is no JavaScript to run for the animation.
    <article className="group animate-in fade-in duration-300">
      <div className="bg-muted relative">
        <Link href={href} aria-label={product.name}>
          <img
            src={product.imageUrl}
            alt=""
            loading="lazy"
            className="block aspect-[3/4] w-full object-cover"
          />
        </Link>
        <AddToCartButton
          className="absolute inset-x-2 bottom-2 transition-opacity md:opacity-0 md:group-focus-within:opacity-100 md:group-hover:opacity-100"
          product={{ id: product.id, name: product.name, priceCents: product.priceCents }}
        />
      </div>
      <div className="mt-2 space-y-0.5 text-sm">
        <Link href={href} className="block hover:underline">
          {product.name}
        </Link>
        <p className="flex gap-2">
          <span className={product.compareAtPriceLabel ? 'text-sale font-semibold' : undefined}>
            {product.priceLabel}
          </span>
          {product.compareAtPriceLabel && (
            <s className="text-muted-foreground">{product.compareAtPriceLabel}</s>
          )}
        </p>
        {colourCount > 1 && <p className="text-muted-foreground text-xs">{colourCount} colours</p>}
      </div>
    </article>
  );
}
