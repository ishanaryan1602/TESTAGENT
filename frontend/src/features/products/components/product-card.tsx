import Link from 'next/link';
import { WishlistButton } from '@/features/wishlist/components/wishlist-button';
import type { Product } from '../types';

const SHOWN_COLOURS = 3;

export function ProductCard({ product }: { product: Product }) {
  const href = `/products/${product.id}`;
  const hiddenColours = product.colors.length - SHOWN_COLOURS;

  return (
    // Fades in with CSS, so there is no JavaScript to run for the animation.
    <article className="group animate-in fade-in duration-300">
      <div className="bg-muted relative">
        <Link href={href} aria-label={product.name}>
          <img
            src={product.imageUrl}
            alt=""
            loading="lazy"
            className="block aspect-[4/3] w-full object-cover"
          />
        </Link>
        <WishlistButton
          productId={product.id}
          name={product.name}
          className="absolute right-1 bottom-1 text-white"
        />
      </div>
      <div className="space-y-1 px-3 pt-3 text-sm">
        <Link href={href} className="block uppercase hover:underline">
          {product.name}
        </Link>
        <p className="flex gap-2 font-semibold">
          <span className={product.compareAtPriceLabel ? 'text-sale' : undefined}>
            {product.priceLabel}
          </span>
          {product.compareAtPriceLabel && (
            <s className="text-foreground/60 font-normal">{product.compareAtPriceLabel}</s>
          )}
        </p>
        {product.colors.length > 0 && (
          <ul className="flex items-center gap-1" aria-label="Colours">
            {product.colors.slice(0, SHOWN_COLOURS).map((color) => (
              <li
                key={color.name}
                title={color.name}
                className="size-3 border border-white/40"
                style={{ backgroundColor: color.hex }}
              />
            ))}
            {hiddenColours > 0 && <li className="text-xs">+{hiddenColours}</li>}
          </ul>
        )}
      </div>
    </article>
  );
}
