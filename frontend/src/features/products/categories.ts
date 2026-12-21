import type { Product } from './types';

export function categoriesOf(products: Product[]): string[] {
  return [...new Set(products.map((product) => product.category))];
}

export function categoryHref(category: string): string {
  return `/?category=${encodeURIComponent(category)}#products`;
}
