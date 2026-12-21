import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { AddToCartButton } from '@/features/cart/components/add-to-cart-button';
import type { Product } from '../types';

export function ProductCard({ product }: { product: Product }) {
  return (
    // Fades in with CSS, so there is no JavaScript to run for the animation.
    <Card className="animate-in fade-in relative h-full pt-0 duration-300">
      <div className="absolute inset-0 z-30 aspect-video bg-black/35" />
      {/* Products have no photos yet, so a generated picture stands in, one per product. */}
      <img
        src={`https://avatar.vercel.sh/${product.id}`}
        alt=""
        loading="lazy"
        className="relative z-20 aspect-video w-full object-cover brightness-60 grayscale dark:brightness-40"
      />
      <CardHeader>
        <CardAction>
          <Badge variant="secondary">{product.priceLabel}</Badge>
        </CardAction>
        <CardTitle>{product.name}</CardTitle>
        <CardDescription className="line-clamp-2">{product.description}</CardDescription>
      </CardHeader>
      <CardFooter className="mt-auto">
        <AddToCartButton
          className="w-full"
          product={{ id: product.id, name: product.name, priceCents: product.priceCents }}
        />
      </CardFooter>
    </Card>
  );
}
