import { beforeEach, describe, expect, it } from 'vitest';
import { cartCount, cartSubtotal, MAX_QUANTITY, useCartStore } from './store';

const shirt = { id: 'p1', name: 'Shirt', priceCents: 129900 };
const cap = { id: 'p2', name: 'Cap', priceCents: 25050 };

beforeEach(() => useCartStore.setState({ items: [] }));

describe('cart store', () => {
  it('adds a product once and counts repeats as quantity', () => {
    const { add } = useCartStore.getState();
    add(shirt);
    add(shirt);

    expect(useCartStore.getState().items).toEqual([
      { productId: 'p1', name: 'Shirt', priceCents: 129900, quantity: 2 },
    ]);
  });

  it('adds the given quantity at once', () => {
    const { add } = useCartStore.getState();
    add(shirt, 3);
    add(shirt, 2);

    expect(useCartStore.getState().items[0]?.quantity).toBe(5);
  });

  it('never goes past the maximum quantity', () => {
    const { add, setQuantity } = useCartStore.getState();
    add(shirt);
    setQuantity('p1', 500);
    add(shirt);

    expect(useCartStore.getState().items[0]?.quantity).toBe(MAX_QUANTITY);
  });

  it('removes a line when its quantity drops below one', () => {
    const { add, setQuantity } = useCartStore.getState();
    add(shirt);
    add(cap);
    setQuantity('p1', 0);

    expect(useCartStore.getState().items.map((item) => item.productId)).toEqual(['p2']);
  });

  it('totals the count and the subtotal in cents', () => {
    const { add } = useCartStore.getState();
    add(shirt);
    add(shirt);
    add(cap);
    const { items } = useCartStore.getState();

    expect(cartCount(items)).toBe(3);
    expect(cartSubtotal(items)).toBe(2 * 129900 + 25050);
  });

  it('clears everything', () => {
    useCartStore.getState().add(shirt);
    useCartStore.getState().clear();

    expect(useCartStore.getState().items).toEqual([]);
  });
});
