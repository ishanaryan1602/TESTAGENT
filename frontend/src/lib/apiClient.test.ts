import { afterEach, describe, expect, it, vi } from 'vitest';
import { apiRequest } from './apiClient';

const requestId = 'req-12345678';

function mockFetch(impl: () => Promise<Response>) {
  const fetchMock = vi.fn(impl);
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

const json = (body: unknown, status = 200) =>
  Promise.resolve(new Response(JSON.stringify(body), { status }));

afterEach(() => vi.unstubAllGlobals());

describe('apiRequest', () => {
  it('calls /api/v1 with the request id and the bearer token', async () => {
    const fetchMock = mockFetch(() => json({ success: true, data: [], requestId }));

    await apiRequest('/products', { requestId, token: 'abc' });

    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('http://api.test/api/v1/products');
    expect(init.headers).toMatchObject({ 'x-request-id': requestId, authorization: 'Bearer abc' });
  });

  it('returns the API body and status as they are', async () => {
    const failure = { success: false, error: { code: 'NOT_FOUND', message: 'Product not found' }, requestId };
    mockFetch(() => json(failure, 404));

    expect(await apiRequest('/products/x', { requestId })).toEqual({ status: 404, body: failure });
  });

  it('turns an unreachable API into a 502 failure instead of throwing', async () => {
    mockFetch(() => Promise.reject(new TypeError('fetch failed')));

    const result = await apiRequest('/products', { requestId });

    expect(result.status).toBe(502);
    expect(result.body).toMatchObject({ success: false, error: { code: 'UPSTREAM_UNAVAILABLE' }, requestId });
  });

  it('turns a reply that is not the API shape into a 502 failure', async () => {
    mockFetch(() => Promise.resolve(new Response('<html>Bad gateway</html>', { status: 502 })));

    const result = await apiRequest('/products', { requestId });

    expect(result.body).toMatchObject({ success: false, error: { code: 'UPSTREAM_INVALID_RESPONSE' } });
  });
});
