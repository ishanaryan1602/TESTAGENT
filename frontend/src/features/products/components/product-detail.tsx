import type { Product } from '../types';
import { ProductPurchase } from './product-purchase';

export function ProductDetail({ product }: { product: Product }) {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      {/* On a phone the picture comes first, as it does in the card. */}
      <img
        src={product.imageUrl}
        alt={product.name}
        className="bg-muted aspect-[1.27] w-full rounded-xl object-cover md:order-2"
      />
      <div className="space-y-6 md:order-1">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold">{product.name}</h1>
          <p className="text-lg">{product.priceLabel}</p>
        </div>
        <ProductPurchase product={product} />
        <p className="text-muted-foreground leading-7">{product.description}</p>
      </div>
    </div>
  );
}
