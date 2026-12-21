import { describe, expect, it } from 'vitest';
import { productFixture } from './product.fixtures';
import { toProduct } from './product.mapper';

const row = productFixture({ id: 'p1', name: 'Shirt', priceCents: 100 });

describe('toProduct', () => {
  it('keeps colours and sections that have the expected shape', () => {
    const colors = [{ name: 'Navy', hex: '#1e3a5f' }];
    const sections = [
      { title: 'Care', description: 'Wash cold.', rows: [{ label: 'Year', value: '2025' }] },
    ];

    expect(toProduct({ ...row, colors, sections })).toMatchObject({ colors, sections });
  });

  it('throws when a JSON column has the wrong shape', () => {
    expect(() => toProduct({ ...row, colors: [{ name: 'Navy' }], sections: [] })).toThrow();
  });
});
