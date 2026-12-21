import express, { Router } from 'express';
import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';
import { NotFoundError } from '../errors';
import type { Log } from '../logger';
import { createErrorHandler } from './error-handler.middleware';
import { notFound } from './not-found.middleware';
import { requestId } from './request-id.middleware';

function buildApp() {
  const log: Log = { info: vi.fn(), warn: vi.fn(), error: vi.fn() };

  const router = Router();
  router.get('/boom', () => {
    throw new TypeError("Cannot read properties of undefined (reading 'code')");
  });
  router.get('/products/:id', () => {
    throw new NotFoundError('Product not found');
  });

  const app = express();
  app.use(requestId);
  app.use(express.json());
  app.use('/api/v1', router);
  app.use(notFound);
  app.use(createErrorHandler(log));
  return { app, log };
}

describe('error handler', () => {
  it('turns an AppError into the failure shape and logs it once as a warning', async () => {
    const { app, log } = buildApp();

    const res = await request(app).get('/api/v1/products/42');

    expect(res.status).toBe(404);
    expect(res.body).toEqual({
      success: false,
      error: { code: 'NOT_FOUND', message: 'Product not found' },
      requestId: res.headers['x-request-id'],
    });
    expect(log.warn).toHaveBeenCalledTimes(1);
    expect(log.warn).toHaveBeenCalledWith(
      'Product not found',
      expect.objectContaining({
        module: 'products',
        route: '/api/v1/products/:id',
        statusCode: 404,
      }),
    );
    expect(log.error).not.toHaveBeenCalled();
  });

  it('hides internal details from the client but logs the real message and stack once', async () => {
    const { app, log } = buildApp();

    const res = await request(app).get('/api/v1/boom');

    expect(res.status).toBe(500);
    expect(res.body.error).toEqual({ code: 'INTERNAL_ERROR', message: 'Internal server error' });
    expect(log.error).toHaveBeenCalledTimes(1);
    expect(log.error).toHaveBeenCalledWith(
      "Cannot read properties of undefined (reading 'code')",
      expect.objectContaining({
        code: 'INTERNAL_ERROR',
        requestId: res.body.requestId,
        stack: expect.stringContaining('TypeError'),
      }),
    );
  });

  it('returns the failure shape for an unknown route and logs it under "http"', async () => {
    const { app, log } = buildApp();

    const res = await request(app).get('/api/v1/nope');

    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('NOT_FOUND');
    expect(log.warn).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({ module: 'http', route: '/api/v1/nope' }),
    );
  });

  it('returns a 400 for a malformed JSON body', async () => {
    const { app } = buildApp();

    const res = await request(app)
      .post('/api/v1/anything')
      .set('Content-Type', 'application/json')
      .send('{bad json');

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('BAD_REQUEST');
  });
});

describe('request id', () => {
  it('keeps a valid ID sent by the caller', async () => {
    const { app } = buildApp();

    const res = await request(app).get('/api/v1/nope').set('x-request-id', 'bff-1234-abcd');

    expect(res.headers['x-request-id']).toBe('bff-1234-abcd');
    expect(res.body.requestId).toBe('bff-1234-abcd');
  });

  it('replaces an invalid ID with a new one', async () => {
    const { app } = buildApp();

    const res = await request(app).get('/api/v1/nope').set('x-request-id', 'bad id!');

    expect(res.headers['x-request-id']).not.toBe('bad id!');
    expect(res.headers['x-request-id']).toMatch(/^[0-9a-f-]{36}$/);
  });
});
