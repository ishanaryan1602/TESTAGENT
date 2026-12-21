import { afterEach, describe, expect, it, vi } from 'vitest';
import type { ApiResult } from './api-types';
import { respond, unwrap, type BffContext } from './bff';

const ctx: BffContext = {
  requestId: 'req-12345678',
  module: 'products',
  method: 'GET',
  route: '/api/products/[id]',
};

afterEach(() => vi.restoreAllMocks());

describe('respond', () => {
  it('reshapes the data and keeps the API envelope', async () => {
    const result: ApiResult<{ priceCents: number }> = {
      status: 200,
      body: { success: true, data: { priceCents: 129900 }, requestId: ctx.requestId },
    };

    const res = respond(ctx, result, (p) => ({ price: p.priceCents / 100 }));

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ success: true, data: { price: 1299 }, requestId: ctx.requestId });
  });

  it('logs a 4xx failure once as a warning, with the backend’s fields', () => {
    const lines = vi.spyOn(console, 'log').mockImplementation(() => undefined);
    const result: ApiResult<never> = {
      status: 404,
      body: { success: false, error: { code: 'NOT_FOUND', message: 'Product not found' }, requestId: ctx.requestId },
    };

    const res = respond(ctx, result);

    expect(res.status).toBe(404);
    expect(lines).toHaveBeenCalledTimes(1);
    expect(JSON.parse(String(lines.mock.calls[0]?.[0]))).toMatchObject({
      level: 'warn',
      service: 'frontend',
      module: 'products',
      requestId: ctx.requestId,
      method: 'GET',
      route: '/api/products/[id]',
      statusCode: 404,
      code: 'NOT_FOUND',
    });
  });

  it('logs a 5xx failure as an error', () => {
    const lines = vi.spyOn(console, 'log').mockImplementation(() => undefined);

    respond(ctx, {
      status: 502,
      body: { success: false, error: { code: 'UPSTREAM_UNAVAILABLE', message: 'The API could not be reached' }, requestId: ctx.requestId },
    });

    expect(JSON.parse(String(lines.mock.calls[0]?.[0])).level).toBe('error');
  });
});

describe('unwrap', () => {
  it('returns the data of a success', () => {
    const data = unwrap(ctx, { status: 200, body: { success: true, data: [1, 2], requestId: ctx.requestId } });

    expect(data).toEqual([1, 2]);
  });

  it('logs a failure once and throws its message', () => {
    const lines = vi.spyOn(console, 'log').mockImplementation(() => undefined);
    const result: ApiResult<never> = {
      status: 500,
      body: { success: false, error: { code: 'INTERNAL_ERROR', message: 'Internal server error' }, requestId: ctx.requestId },
    };

    expect(() => unwrap(ctx, result)).toThrow('Internal server error');
    expect(lines).toHaveBeenCalledTimes(1);
  });
});
