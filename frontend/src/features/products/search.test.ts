import { describe, expect, it } from 'vitest';
import { matchesQuery } from './search';
import type { Product } from './types';

const tee = { name: 'Classic Tee', description: 'Soft cotton', category: 'Clothing' } as Product;

describe('matchesQuery', () => {
  it('finds a product by any word, whatever the case', () => {
    expect(matchesQuery(tee, 'cotton')).toBe(true);
    expect(matchesQuery(tee, 'CLASSIC clothing')).toBe(true);
  });

  it('needs every word to match', () => {
    expect(matchesQuery(tee, 'cotton shoes')).toBe(false);
  });

  it('matches everything for an empty query', () => {
    expect(matchesQuery(tee, '  ')).toBe(true);
  });
});
