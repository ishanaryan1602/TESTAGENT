import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';
import { createV1Router } from '../../api/v1';
import { createApp } from '../../app';
import type { Log } from '../../shared/logger';
import { ProductController } from './product.controller';
import { createProductRouter } from './product.router';
import { ProductService } from './product.service';
import { productFixture } from './product.fixtures';
import type { ProductRepository } from './product.types';

const shirt = productFixture({
  id: '3f1c2a4e-8b6d-4c1e-9a2b-8f6d0e3a1c77',
  name: 'Shirt',
  description: 'Cotton shirt',
  priceCents: 129900,
});

class FakeProductRepository implements ProductRepository {
  findAll = () => Promise.resolve([shirt]);
  findById = (id: string) => Promise.resolve(id === shirt.id ? shirt : null);
  findByIds = (ids: string[]) => Promise.resolve(ids.includes(shirt.id) ? [shirt] : []);
}

function buildApp() {
  const log: Log = { info: vi.fn(), warn: vi.fn(), error: vi.fn() };
  const controller = new ProductController(new ProductService(new FakeProductRepository()));
  return createApp({
    v1Router: createV1Router({ products: createProductRouter(controller) }),
    getLogger: () => log,
    corsOrigin: 'http://localhost:3000',
    rateLimit: { windowMs: 60_000, limit: 100 },
  });
}

describe('products', () => {
  it('lists products', async () => {
    const res = await request(buildApp()).get('/api/v1/products');

    expect(res.status).toBe(200);
    expect(res.body.data).toEqual([shirt]);
  });

  it('returns one product by id', async () => {
    const res = await request(buildApp()).get(`/api/v1/products/${shirt.id}`);

    expect(res.status).toBe(200);
    expect(res.body.data.name).toBe('Shirt');
  });

  it('answers 404 NOT_FOUND for an unknown id', async () => {
    const res = await request(buildApp()).get(
      '/api/v1/products/0b0c0d0e-1111-4222-8333-444455556666',
    );

    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe('NOT_FOUND');
  });

  it('answers 400 VALIDATION_ERROR for an id that is not a uuid', async () => {
    const res = await request(buildApp()).get('/api/v1/products/abc');

    expect(res.status).toBe(400);
    expect(res.body.error.details[0].field).toBe('id');
  });
});
