import type { Product } from '../types';
import { ProductPurchase } from './product-purchase';
import { ProductSections } from './product-sections';

export function ProductDetail({ product }: { product: Product }) {
  return (
    <div className="grid gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold">{product.name}</h1>
          <p className="flex items-baseline gap-2 text-lg">
            <span>{product.priceLabel}</span>
            {product.compareAtPriceLabel && (
              <s className="text-muted-foreground">{product.compareAtPriceLabel}</s>
            )}
          </p>
        </div>
        <ProductPurchase product={product} />
        <p className="text-muted-foreground leading-7">{product.description}</p>
        <ProductSections sections={product.sections} />
      </div>
      {/* Two columns of square pictures. On a phone they sit above the details. */}
      <ul className="grid grid-cols-2 gap-4 md:content-start max-md:order-first">
        {product.images.map((src, index) => (
          <li key={src}>
            <img
              src={src}
              alt={`${product.name}, picture ${index + 1}`}
              loading={index === 0 ? 'eager' : 'lazy'}
              className="bg-muted aspect-square w-full rounded-xl border object-cover"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
