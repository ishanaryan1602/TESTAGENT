import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { AddToCartButton } from '@/features/cart/components/add-to-cart-button';
import type { Product } from '../types';

export function ProductCard({ product }: { product: Product }) {
  return (
    // Fades in with CSS, so there is no JavaScript to run for the animation.
    <Card className="animate-in fade-in h-full duration-300">
      <CardHeader>
        <CardTitle>{product.name}</CardTitle>
        <CardDescription className="line-clamp-2">{product.description}</CardDescription>
      </CardHeader>
      <CardFooter className="mt-auto justify-between gap-2">
        <span className="font-medium">{product.priceLabel}</span>
        <AddToCartButton
          product={{ id: product.id, name: product.name, priceCents: product.priceCents }}
        />
      </CardFooter>
    </Card>
  );
}
