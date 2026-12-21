import { sizesFor } from '../sizes';
import type { Product } from '../types';
import { ProductColors } from './product-colors';
import { ProductGallery } from './product-gallery';
import { ProductPurchase } from './product-purchase';
import { ProductSections } from './product-sections';
import { ProductSizes } from './product-sizes';

export function ProductDetail({ product }: { product: Product }) {
  return (
    // Pictures on the left half. The details stay in view on the right while the pictures scroll.
    <div className="grid lg:grid-cols-2">
      <ProductGallery name={product.name} images={product.images} />

      <div className="px-4 py-8 md:px-12 lg:sticky lg:top-16 lg:self-start">
        <div className="max-w-md space-y-8">
          <div className="space-y-1">
            <h1 className="text-sm font-medium uppercase">{product.name}</h1>
            <p className="flex flex-wrap items-baseline gap-2 text-sm">
              <span
                className={product.discountPercent !== null ? 'text-sale font-semibold' : undefined}
              >
                {product.priceLabel}
              </span>
              {product.compareAtPriceLabel && (
                <s className="text-foreground/60">{product.compareAtPriceLabel}</s>
              )}
            </p>
            <p className="text-foreground/60 text-xs">MRP inclusive of all taxes</p>
          </div>

          <ProductColors colors={product.colors} />
          <ProductSizes sizes={sizesFor(product.category)} />
          <ProductPurchase product={product} />
          <ProductSections
            description={product.description}
            highlights={product.highlights}
            sections={product.sections}
          />
        </div>
      </div>
    </div>
  );
}
