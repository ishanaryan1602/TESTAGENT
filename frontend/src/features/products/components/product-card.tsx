import Link from 'next/link';
import { Card, CardContent, CardDescription, CardTitle } from '@/components/ui/card';
import { AddToCartButton } from '@/features/cart/components/add-to-cart-button';
import type { Product } from '../types';

export function ProductCard({ product }: { product: Product }) {
  return (
    // Fades in with CSS, so there is no JavaScript to run for the animation.
    <Card className="animate-in fade-in h-full overflow-hidden p-0 duration-300">
      <Link href={`/products/${product.id}`} aria-label={product.name}>
        <img
          src={product.imageUrl}
          alt=""
          loading="lazy"
          className="block aspect-[1.27] w-full object-cover object-center"
        />
      </Link>
      <CardContent className="flex h-full flex-col gap-4 pb-6">
        <CardTitle className="text-xl font-semibold">
          <Link href={`/products/${product.id}`} className="hover:underline">
            {product.name}
          </Link>
        </CardTitle>
        <CardDescription className="text-muted-foreground line-clamp-2 font-medium">
          {product.description}
        </CardDescription>
        <div className="mt-auto flex items-center justify-between gap-2">
          <span className="text-lg font-semibold">{product.priceLabel}</span>
          <AddToCartButton
            product={{ id: product.id, name: product.name, priceCents: product.priceCents }}
          />
        </div>
      </CardContent>
    </Card>
  );
}
