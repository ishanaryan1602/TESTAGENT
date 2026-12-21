import { randomUUID } from 'node:crypto';
import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createV1Router } from '../../api/v1';
import { createApp } from '../../app';
import type { Log } from '../../shared/logger';
import { createAuthenticate } from '../../shared/middleware/authenticate.middleware';
import { CouponService } from '../coupons/coupon.service';
import type { Coupon } from '../coupons/coupon.types';
import { ProductService } from '../products/product.service';
import { productFixture } from '../products/product.fixtures';
import { OrderController } from './order.controller';
import { createOrderRouter } from './order.router';
import { OrderService } from './order.service';
import type { NewOrder, Order, OrderRepository } from './order.types';

const shirt = productFixture({
  id: '3f1c2a4e-8b6d-4c1e-9a2b-8f6d0e3a1c77',
  name: 'Shirt',
  priceCents: 100000,
});
const cap = productFixture({
  id: '7a9d1b22-5c3e-4f10-8a6b-2d4e6f8a0b1c',
  name: 'Cap',
  priceCents: 25050,
});
const coupons: Coupon[] = [
  { code: 'SAVE10', percentOff: 10, active: true },
  { code: 'OLD50', percentOff: 50, active: false },
];

class InMemoryOrderRepository implements OrderRepository {
  orders: Order[] = [];

  create = (data: NewOrder) => {
    const order: Order = { ...data, id: randomUUID(), status: 'PENDING', createdAt: new Date() };
    this.orders.push(order);
    return Promise.resolve(order);
  };

  findByUser = (userId: string) => Promise.resolve(this.orders.filter((o) => o.userId === userId));

  findById = (id: string) => Promise.resolve(this.orders.find((o) => o.id === id) ?? null);
}

let orders: InMemoryOrderRepository;

function buildApp() {
  orders = new InMemoryOrderRepository();
  const log: Log = { info: vi.fn(), warn: vi.fn(), error: vi.fn() };
  const products = new ProductService({
    findAll: () => Promise.resolve([shirt, cap]),
    findById: (id) => Promise.resolve([shirt, cap].find((p) => p.id === id) ?? null),
    findByIds: (ids) => Promise.resolve([shirt, cap].filter((p) => ids.includes(p.id))),
  });
  const couponService = new CouponService({
    findByCode: (code) => Promise.resolve(coupons.find((c) => c.code === code) ?? null),
  });
  const controller = new OrderController(new OrderService(orders, products, couponService));
  // In these tests the token is simply the user id.
  const authenticate = createAuthenticate({ verifyToken: (token) => token });

  return createApp({
    v1Router: createV1Router({ orders: createOrderRouter(controller, authenticate) }),
    getLogger: () => log,
    corsOrigin: 'http://localhost:3000',
    rateLimit: { windowMs: 60_000, limit: 100 },
  });
}

let app: ReturnType<typeof buildApp>;
beforeEach(() => {
  app = buildApp();
});

const placeOrder = (body: unknown, user = 'user-1') =>
  request(app).post('/api/v1/orders').set('Authorization', `Bearer ${user}`).send(body);

describe('POST /api/v1/orders', () => {
  it('prices the items from the catalogue and starts as PENDING', async () => {
    const res = await placeOrder({
      items: [
        { productId: shirt.id, quantity: 2 },
        { productId: cap.id, quantity: 1 },
      ],
    });

    expect(res.status).toBe(201);
    expect(res.body.data).toMatchObject({
      status: 'PENDING',
      subtotalCents: 225050,
      discountCents: 0,
      totalCents: 225050,
      couponCode: null,
    });
  });

  it('applies the percentage from a valid coupon', async () => {
    const res = await placeOrder({
      items: [{ productId: shirt.id, quantity: 1 }],
      couponCode: 'save10',
    });

    expect(res.status).toBe(201);
    expect(res.body.data).toMatchObject({
      couponCode: 'SAVE10',
      discountCents: 10000,
      totalCents: 90000,
    });
  });

  it('merges the same product listed twice', async () => {
    const res = await placeOrder({
      items: [
        { productId: cap.id, quantity: 1 },
        { productId: cap.id, quantity: 2 },
      ],
    });

    expect(res.body.data.items).toEqual([
      { productId: cap.id, quantity: 3, unitPriceCents: 25050 },
    ]);
  });

  it('rejects an inactive coupon with a couponCode detail', async () => {
    const res = await placeOrder({
      items: [{ productId: shirt.id, quantity: 1 }],
      couponCode: 'OLD50',
    });

    expect(res.status).toBe(400);
    expect(res.body.error.details[0].field).toBe('couponCode');
    expect(orders.orders).toHaveLength(0);
  });

  it('rejects a product that does not exist', async () => {
    const res = await placeOrder({
      items: [{ productId: '0b0c0d0e-1111-4222-8333-444455556666', quantity: 1 }],
    });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('rejects an empty cart and a zero quantity', async () => {
    expect((await placeOrder({ items: [] })).status).toBe(400);
    expect((await placeOrder({ items: [{ productId: shirt.id, quantity: 0 }] })).status).toBe(400);
  });

  it('answers 401 without a token', async () => {
    const res = await request(app)
      .post('/api/v1/orders')
      .send({ items: [{ productId: shirt.id, quantity: 1 }] });

    expect(res.status).toBe(401);
  });
});

describe('reading orders', () => {
  it('lists only the signed-in user’s orders', async () => {
    await placeOrder({ items: [{ productId: shirt.id, quantity: 1 }] }, 'user-1');
    await placeOrder({ items: [{ productId: cap.id, quantity: 1 }] }, 'user-2');

    const res = await request(app).get('/api/v1/orders').set('Authorization', 'Bearer user-1');

    expect(res.body.data).toHaveLength(1);
    expect(res.body.data[0].userId).toBe('user-1');
  });

  it('returns your own order and 404 for someone else’s', async () => {
    const created = await placeOrder({ items: [{ productId: shirt.id, quantity: 1 }] }, 'user-1');
    const id: string = created.body.data.id;

    const own = await request(app)
      .get(`/api/v1/orders/${id}`)
      .set('Authorization', 'Bearer user-1');
    const other = await request(app)
      .get(`/api/v1/orders/${id}`)
      .set('Authorization', 'Bearer user-2');

    expect(own.status).toBe(200);
    expect(other.status).toBe(404);
    expect(other.body.error.code).toBe('NOT_FOUND');
  });
});
