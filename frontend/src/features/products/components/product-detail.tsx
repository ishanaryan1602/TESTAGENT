import { WishlistButton } from '@/features/wishlist/components/wishlist-button';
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

      <div className="px-4 py-8 md:px-12 lg:sticky lg:top-16 lg:self-start lg:pt-32">
        <div className="mx-auto max-w-[460px] space-y-10">
          <div className="space-y-1">
            {product.discountPercent !== null && (
              <span className="bg-foreground text-background mb-3 inline-block px-2 py-0.5">
                -{product.discountPercent}%
              </span>
            )}
            <div className="flex items-start justify-between gap-4">
              <h1 className="text-lg uppercase">{product.name}</h1>
              <WishlistButton productId={product.id} name={product.name} className="-mt-2 -mr-2" />
            </div>
            <p className="flex flex-wrap items-baseline gap-2">
              <span className={product.discountPercent !== null ? 'text-sale' : undefined}>
                {product.priceLabel}
              </span>
              {product.compareAtPriceLabel && <s>{product.compareAtPriceLabel}</s>}
            </p>
            <p>MRP inclusive of all taxes</p>
          </div>

          <ProductColors colors={product.colors} />
          <div className="space-y-5">
            <ProductSizes sizes={sizesFor(product.category)} />
            <ProductPurchase product={product} />
          </div>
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
