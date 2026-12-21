import { describe, expect, it } from 'vitest';
import { safeRedirect } from './redirect';

describe('safeRedirect', () => {
  it('keeps a path on this site', () => {
    expect(safeRedirect('/checkout')).toBe('/checkout');
  });

  it('falls back to the home page for anything else', () => {
    for (const next of [
      undefined,
      ['/a', '/b'],
      '',
      'https://evil.example',
      '//evil.example',
      '/\\evil.example',
    ]) {
      expect(safeRedirect(next)).toBe('/');
    }
  });
});
