import express from 'express';
import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';
import { z } from 'zod';
import type { Log } from '../logger';
import { sendSuccess } from '../response';
import { createErrorHandler } from './error-handler.middleware';
import { requestId } from './request-id.middleware';
import { validate } from './validate.middleware';

function buildApp() {
  const log: Log = { info: vi.fn(), warn: vi.fn(), error: vi.fn() };
  const app = express();
  app.use(requestId);
  app.use(express.json());
  app.post('/items', validate(z.object({ name: z.string().min(1), qty: z.number().int() })), (req, res) =>
    sendSuccess(res, req.body),
  );
  app.use(createErrorHandler(log));
  return app;
}

describe('validate middleware', () => {
  it('passes a valid body on to the handler', async () => {
    const res = await request(buildApp()).post('/items').send({ name: 'Shirt', qty: 2 });

    expect(res.status).toBe(200);
    expect(res.body.data).toEqual({ name: 'Shirt', qty: 2 });
  });

  it('answers 400 VALIDATION_ERROR with one detail per problem', async () => {
    const res = await request(buildApp()).post('/items').send({ qty: 'two' });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
    expect(res.body.error.details.map((d: { field: string }) => d.field).sort()).toEqual(['name', 'qty']);
  });
});
