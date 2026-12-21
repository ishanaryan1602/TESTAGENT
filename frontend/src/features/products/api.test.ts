import { describe, expect, it } from 'vitest';
import { toProduct } from './api';

describe('toProduct', () => {
  it('keeps the product fields and adds a price label', () => {
    expect(
      toProduct({ id: 'p1', name: 'Shirt', description: 'Cotton', priceCents: 129900 }),
    ).toEqual({
      id: 'p1',
      name: 'Shirt',
      description: 'Cotton',
      priceCents: 129900,
      priceLabel: '₹1,299.00',
    });
  });
});
