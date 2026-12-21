import { describe, expect, it } from 'vitest';
import { toProduct } from './api';

describe('toProduct', () => {
  it('keeps the product fields and adds a price label', () => {
    expect(
      toProduct({ id: 'p1', name: 'Shirt', description: 'Cotton', priceCents: 129900, imageUrl: null }),
    ).toEqual({
      id: 'p1',
      name: 'Shirt',
      description: 'Cotton',
      priceCents: 129900,
      imageUrl: 'https://avatar.vercel.sh/p1',
      priceLabel: '₹1,299.00',
    });
  });
});
