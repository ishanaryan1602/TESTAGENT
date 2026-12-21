import 'server-only';
import { apiRequest } from '@/lib/apiClient';
import { logFailure, unwrap } from '@/lib/bff';
import { formatPrice } from '@/lib/format';
import { createPageContext } from '@/lib/request-context';
import type { ApiProduct, Product } from './types';

// Shown for a product that has no picture yet.
const placeholderImage = (id: string) => `https://avatar.vercel.sh/${id}`;

export function toProduct(product: ApiProduct): Product {
  const imageUrl = product.imageUrl ?? placeholderImage(product.id);
  return {
    id: product.id,
    name: product.name,
    description: product.description,
    priceCents: product.priceCents,
    category: product.category,
    imageUrl,
    priceLabel: formatPrice(product.priceCents),
    compareAtPriceLabel:
      product.compareAtPriceCents === null ? null : formatPrice(product.compareAtPriceCents),
    discountPercent:
      product.compareAtPriceCents === null
        ? null
        : Math.round(
            ((product.compareAtPriceCents - product.priceCents) / product.compareAtPriceCents) *
              100,
          ),
    highlights: product.highlights,
    images: product.images.length > 0 ? product.images : [imageUrl],
    colors: product.colors,
    sections: product.sections,
  };
}

/** Null when there is no such product, so the page can show not-found. Any other failure is thrown. */
export async function fetchProduct(id: string): Promise<Product | null> {
  const ctx = await createPageContext('products', '/products/[id]');
  const result = await apiRequest<ApiProduct>(`/products/${encodeURIComponent(id)}`, ctx);
  // A malformed id is rejected by the API's validation (400), which is also "no such product" to a visitor.
  if (result.status === 404 || result.status === 400) {
    logFailure(ctx, result);
    return null;
  }
  return toProduct(unwrap(ctx, result));
}

/** Called from server components. A failure is logged and thrown, so error.tsx shows. */
export async function fetchProducts(): Promise<Product[]> {
  const ctx = await createPageContext('products', '/');
  const result = await apiRequest<ApiProduct[]>('/products', ctx);
  return unwrap(ctx, result).map(toProduct);
}
