import { sizesFor } from '../sizes';
import type { Product } from '../types';
import { ProductAssurances } from './product-assurances';
import { ProductColors } from './product-colors';
import { ProductGallery } from './product-gallery';
import { ProductPurchase } from './product-purchase';
import { ProductSizes } from './product-sizes';
import { ProductSections } from './product-sections';

export function ProductDetail({ product }: { product: Product }) {
  return (
    // The pictures scroll on the left while the details stay in view on the right.
    <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-12">
      <ProductGallery name={product.name} images={product.images} />

      <div className="max-w-md space-y-6 lg:sticky lg:top-24 lg:self-start">
        <div className="space-y-2">
          <h1 className="text-xl font-semibold">{product.name}</h1>
          <p className="flex flex-wrap items-baseline gap-2">
            <span
              className={
                product.discountPercent !== null ? 'text-sale text-lg font-semibold' : 'text-lg'
              }
            >
              {product.priceLabel}
            </span>
            {product.compareAtPriceLabel && (
              <s className="text-muted-foreground">{product.compareAtPriceLabel}</s>
            )}
          </p>
          <p className="text-muted-foreground text-xs">Inclusive of all taxes</p>
        </div>

        <ProductColors colors={product.colors} />
        <ProductSizes sizes={sizesFor(product.category)} />
        <ProductPurchase product={product} />
        <ProductAssurances />

        <div className="space-y-2 text-sm">
          <p className="leading-6">{product.description}</p>
          {product.highlights.length > 0 && (
            <ul className="list-disc space-y-1 pl-5 leading-6">
              {product.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          )}
        </div>

        <ProductSections sections={product.sections} />
      </div>
    </div>
  );
}
