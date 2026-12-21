import { describe, expect, it } from 'vitest';
import { formatPrice } from './format';

describe('formatPrice', () => {
  it('shows cents as rupees with Indian digit grouping', () => {
    expect(formatPrice(129900)).toBe('₹1,299.00');
    expect(formatPrice(12345678)).toBe('₹1,23,456.78');
  });
});
