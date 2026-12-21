import type { Product } from './product.types';

/** A product for tests. Only the fields a test cares about need to be passed. */
export function productFixture(
  fields: Pick<Product, 'id' | 'name' | 'priceCents'> & Partial<Product>,
): Product {
  return {
    description: '',
    category: 'General',
    imageUrl: null,
    compareAtPriceCents: null,
    highlights: [],
    images: [],
    colors: [],
    sections: [],
    ...fields,
  };
}
