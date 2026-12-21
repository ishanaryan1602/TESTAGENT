import 'server-only';
import { apiRequest } from '@/lib/apiClient';
import { unwrap } from '@/lib/bff';
import { formatPrice } from '@/lib/format';
import { createPageContext } from '@/lib/request-context';
import type { ApiProduct, Product } from './types';

export function toProduct(product: ApiProduct): Product {
  return {
    id: product.id,
    name: product.name,
    description: product.description,
    priceCents: product.priceCents,
    priceLabel: formatPrice(product.priceCents),
  };
}

/** Called from server components. A failure is logged and thrown, so error.tsx shows. */
export async function fetchProducts(): Promise<Product[]> {
  const ctx = await createPageContext('products', '/');
  const result = await apiRequest<ApiProduct[]>('/products', ctx);
  return unwrap(ctx, result).map(toProduct);
}
