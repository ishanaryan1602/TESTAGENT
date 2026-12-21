import { Separator } from '@/components/ui/separator';
import type { Product } from '../types';
import { ProductAssurances } from './product-assurances';
import { ProductBuyBox } from './product-buy-box';
import { ProductColors } from './product-colors';
import { ProductGallery } from './product-gallery';
import { ProductSections } from './product-sections';

export function ProductDetail({ product }: { product: Product }) {
  return (
    <div className="space-y-10">
      {/* Pictures, details and the buy box in three columns. They stack on a phone. */}
      <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_minmax(0,3fr)] lg:gap-10">
        <ProductGallery name={product.name} images={product.images} />

        <div className="space-y-5">
          <h1 className="text-3xl font-semibold">{product.name}</h1>
          <Separator />
          <div className="space-y-1">
            <p className="flex flex-wrap items-baseline gap-3">
              {product.discountPercent !== null && (
                <span className="text-2xl text-red-700">-{product.discountPercent}%</span>
              )}
              <span className="text-3xl font-semibold">{product.priceLabel}</span>
            </p>
            {product.compareAtPriceLabel && (
              <p className="text-muted-foreground text-sm">
                M.R.P.: <s>{product.compareAtPriceLabel}</s>
              </p>
            )}
            <p className="text-muted-foreground text-sm">Inclusive of all taxes</p>
          </div>
          <ProductAssurances />
          <ProductColors colors={product.colors} />
          <Separator />
          <div className="space-y-2">
            <h2 className="font-semibold">About this item</h2>
            <p className="text-muted-foreground leading-7">{product.description}</p>
            {product.highlights.length > 0 && (
              <ul className="list-disc space-y-1.5 pl-5 text-sm leading-6">
                {product.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <ProductBuyBox product={product} />
      </div>

      <section aria-labelledby="information-heading" className="space-y-2">
        <h2 id="information-heading" className="text-xl font-semibold">
          Product information
        </h2>
        <ProductSections sections={product.sections} />
      </section>
    </div>
  );
}
