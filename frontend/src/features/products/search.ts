import type { Product } from './types';

/** True when every word of the query is in the name, description or category. */
export function matchesQuery(product: Product, query: string): boolean {
  const text = `${product.name} ${product.description} ${product.category}`.toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => text.includes(word));
}
