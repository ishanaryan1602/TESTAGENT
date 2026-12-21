import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';
import { createApp } from '../../app';
import { createV1Router } from '../../api/v1';
import type { Log } from '../../shared/logger';
import { HealthController } from './health.controller';
import { createHealthRouter } from './health.router';
import { HealthService } from './health.service';

function buildApp() {
  const log: Log = { info: vi.fn(), warn: vi.fn(), error: vi.fn() };
  const controller = new HealthController(new HealthService());
  const app = createApp({
    v1Router: createV1Router({ health: createHealthRouter(controller) }),
    getLogger: () => log,
    corsOrigin: 'http://localhost:3000',
    rateLimit: { windowMs: 60_000, limit: 2 },
  });
  return { app, log };
}

describe('GET /api/v1/health', () => {
  it('returns the success shape with the request id', async () => {
    const { app } = buildApp();

    const res = await request(app).get('/api/v1/health');

    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      success: true,
      data: { status: 'ok', uptimeSeconds: expect.any(Number), timestamp: expect.any(String) },
      requestId: res.headers['x-request-id'],
    });
  });

  it('logs one line per request with the route pattern', async () => {
    const { app, log } = buildApp();

    await request(app).get('/api/v1/health');

    expect(log.info).toHaveBeenCalledWith(
      'request completed',
      expect.objectContaining({
        method: 'GET',
        route: '/api/v1/health',
        statusCode: 200,
        durationMs: expect.any(Number),
      }),
    );
  });

  it('rejects requests over the rate limit with the failure shape', async () => {
    const { app } = buildApp();

    await request(app).get('/api/v1/health');
    await request(app).get('/api/v1/health');
    const res = await request(app).get('/api/v1/health');

    expect(res.status).toBe(429);
    expect(res.body.error.code).toBe('RATE_LIMITED');
  });

  it('sets security headers', async () => {
    const { app } = buildApp();

    const res = await request(app).get('/api/v1/health');

    expect(res.headers['x-powered-by']).toBeUndefined();
    expect(res.headers['x-content-type-options']).toBe('nosniff');
  });
});

describe('versioning', () => {
  it('does not serve the API without the /api/v1 prefix', async () => {
    const { app } = buildApp();

    const res = await request(app).get('/health');

    expect(res.status).toBe(404);
  });
});
