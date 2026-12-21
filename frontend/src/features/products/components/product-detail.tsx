import type { Product } from '../types';
import { ProductAssurances } from './product-assurances';
import { ProductPurchase } from './product-purchase';
import { ProductSections } from './product-sections';

export function ProductDetail({ product }: { product: Product }) {
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-12">
      {/* Two columns of square pictures on the left. On a phone they sit above the details. */}
      <ul className="grid grid-cols-2 gap-4 lg:content-start">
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
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold">{product.name}</h1>
          <p className="flex items-baseline gap-2 text-xl">
            <span>{product.priceLabel}</span>
            {product.compareAtPriceLabel && (
              <s className="text-muted-foreground text-base">{product.compareAtPriceLabel}</s>
            )}
          </p>
          <p className="text-sm text-green-700">In stock, ready to ship</p>
        </div>
        <p className="text-muted-foreground leading-7">{product.description}</p>
        <ProductPurchase product={product} />
        <ProductAssurances />
        <ProductSections sections={product.sections} />
      </div>
    </div>
  );
}
