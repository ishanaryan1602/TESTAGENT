import { afterEach, describe, expect, it, vi } from 'vitest';
import { handleCreateOrder, toOrder } from './server';

vi.mock('@/lib/session', () => ({ readToken: vi.fn().mockResolvedValue('user-jwt') }));

const apiOrder = {
  id: 'o1',
  status: 'PENDING' as const,
  subtotalCents: 100000,
  discountCents: 10000,
  totalCents: 90000,
  couponCode: 'SAVE10',
};

afterEach(() => vi.unstubAllGlobals());

describe('toOrder', () => {
  it('turns cents into labels and hides a zero discount', () => {
    expect(toOrder(apiOrder)).toMatchObject({
      subtotalLabel: '₹1,000.00',
      discountLabel: '₹100.00',
      totalLabel: '₹900.00',
    });
    expect(toOrder({ ...apiOrder, discountCents: 0, couponCode: null }).discountLabel).toBeNull();
  });
});

describe('handleCreateOrder', () => {
  it('sends the cart with the cookie token to the API and returns the reshaped order', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(
        new Response(JSON.stringify({ success: true, data: apiOrder, requestId: 'r1' }), {
          status: 201,
        }),
      );
    vi.stubGlobal('fetch', fetchMock);
    const cart = { items: [{ productId: 'p1', quantity: 1 }], couponCode: 'SAVE10' };

    const res = await handleCreateOrder(
      new Request('http://localhost/api/orders', { method: 'POST', body: JSON.stringify(cart) }),
    );

    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe('http://api.test/api/v1/orders');
    expect(init.headers).toMatchObject({ authorization: 'Bearer user-jwt' });
    expect(JSON.parse(String(init.body))).toEqual(cart);
    expect(res.status).toBe(201);
    expect((await res.json()).data.totalLabel).toBe('₹900.00');
  });
});
