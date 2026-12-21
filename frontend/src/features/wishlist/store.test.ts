import { beforeEach, describe, expect, it } from 'vitest';
import { useWishlistStore } from './store';

beforeEach(() => useWishlistStore.setState({ ids: [] }));

describe('wishlist store', () => {
  it('saves a product and removes it when toggled again', () => {
    const { toggle } = useWishlistStore.getState();
    toggle('p1');
    toggle('p2');
    expect(useWishlistStore.getState().ids).toEqual(['p1', 'p2']);

    toggle('p1');
    expect(useWishlistStore.getState().ids).toEqual(['p2']);
  });
});
