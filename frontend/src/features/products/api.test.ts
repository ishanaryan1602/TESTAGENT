import { describe, expect, it } from 'vitest';
import { toProduct } from './api';
import type { ApiProduct } from './types';

const apiProduct: ApiProduct = {
  id: 'p1',
  name: 'Shirt',
  description: 'Cotton',
  priceCents: 129900,
  category: 'Clothing',
  imageUrl: null,
  compareAtPriceCents: null,
  highlights: [],
  images: [],
  colors: [],
  sections: [],
};

describe('toProduct', () => {
  it('adds price labels and a placeholder picture', () => {
    expect(toProduct(apiProduct)).toMatchObject({
      imageUrl: 'https://avatar.vercel.sh/p1',
      priceLabel: '₹1,299.00',
      compareAtPriceLabel: null,
      images: ['https://avatar.vercel.sh/p1'],
    });
  });

  it('labels the old price when the product is discounted', () => {
    expect(toProduct({ ...apiProduct, compareAtPriceCents: 159900 }).compareAtPriceLabel).toBe(
      '₹1,599.00',
    );
  });

  it('works out the discount in whole percent', () => {
    expect(toProduct({ ...apiProduct, compareAtPriceCents: 159900 }).discountPercent).toBe(19);
    expect(toProduct(apiProduct).discountPercent).toBeNull();
  });

  it('keeps the gallery pictures the API sends', () => {
    expect(toProduct({ ...apiProduct, images: ['a', 'b'] }).images).toEqual(['a', 'b']);
  });
});
