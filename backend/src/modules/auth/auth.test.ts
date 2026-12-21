import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';
import { createV1Router } from '../../api/v1';
import { createApp } from '../../app';
import { UnauthorizedError } from '../../shared/errors';
import type { Log } from '../../shared/logger';
import { createAuthenticate } from '../../shared/middleware/authenticate.middleware';
import { AuthController } from './auth.controller';
import { createAuthRouter } from './auth.router';
import { AuthService } from './auth.service';
import type { AuthRepository, NewUser, PasswordHasher, TokenService, User, UserRecord } from './auth.types';

class InMemoryAuthRepository implements AuthRepository {
  private users: UserRecord[] = [];

  findByEmail = (email: string) => Promise.resolve(this.users.find((u) => u.email === email) ?? null);

  findById = (id: string) => Promise.resolve(this.users.find((u) => u.id === id) ?? null);

  create = (data: NewUser): Promise<User> => {
    const record = { id: `user-${this.users.length + 1}`, ...data };
    this.users.push(record);
    return Promise.resolve({ id: record.id, email: record.email, name: record.name });
  };
}

const fakeHasher: PasswordHasher = {
  hash: (password) => Promise.resolve(`hashed:${password}`),
  compare: (password, hash) => Promise.resolve(hash === `hashed:${password}`),
};

const fakeTokens: TokenService = {
  sign: (userId) => `token-for-${userId}`,
  verify: (token) => {
    if (!token.startsWith('token-for-')) throw new UnauthorizedError('Invalid or expired token');
    return token.slice('token-for-'.length);
  },
};

function buildApp() {
  const log: Log = { info: vi.fn(), warn: vi.fn(), error: vi.fn() };
  const service = new AuthService(new InMemoryAuthRepository(), fakeHasher, fakeTokens);
  const router = createAuthRouter(new AuthController(service), createAuthenticate(service));
  return createApp({
    v1Router: createV1Router({ auth: router }),
    getLogger: () => log,
    corsOrigin: 'http://localhost:3000',
    rateLimit: { windowMs: 60_000, limit: 100 },
  });
}

const newUser = { email: 'Asha@Example.com ', name: 'Asha', password: 'correct-horse' };

describe('POST /api/v1/auth/register', () => {
  it('creates the user, returns a token and never returns the password hash', async () => {
    const res = await request(buildApp()).post('/api/v1/auth/register').send(newUser);

    expect(res.status).toBe(201);
    expect(res.body.data.user).toEqual({ id: 'user-1', email: 'asha@example.com', name: 'Asha' });
    expect(res.body.data.token).toBe('token-for-user-1');
    expect(JSON.stringify(res.body)).not.toContain('hashed');
  });

  it('answers 409 CONFLICT when the email is taken', async () => {
    const app = buildApp();
    await request(app).post('/api/v1/auth/register').send(newUser);

    const res = await request(app).post('/api/v1/auth/register').send(newUser);

    expect(res.status).toBe(409);
    expect(res.body.error.code).toBe('CONFLICT');
  });

  it('answers 400 VALIDATION_ERROR for a short password and a bad email', async () => {
    const res = await request(buildApp())
      .post('/api/v1/auth/register')
      .send({ email: 'nope', name: 'A', password: 'short' });

    expect(res.status).toBe(400);
    expect(res.body.error.details.map((d: { field: string }) => d.field).sort()).toEqual(['email', 'password']);
  });
});

describe('POST /api/v1/auth/login', () => {
  it('returns a token for the right password', async () => {
    const app = buildApp();
    await request(app).post('/api/v1/auth/register').send(newUser);

    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: 'asha@example.com', password: 'correct-horse' });

    expect(res.status).toBe(200);
    expect(res.body.data.token).toBe('token-for-user-1');
  });

  it('answers 401 with the same message for a wrong password and an unknown email', async () => {
    const app = buildApp();
    await request(app).post('/api/v1/auth/register').send(newUser);

    const wrongPassword = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: 'asha@example.com', password: 'wrong-password' });
    const unknownEmail = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: 'nobody@example.com', password: 'whatever-123' });

    expect(wrongPassword.status).toBe(401);
    expect(unknownEmail.status).toBe(401);
    expect(wrongPassword.body.error.message).toBe(unknownEmail.body.error.message);
  });
});

describe('GET /api/v1/auth/me', () => {
  it('answers 401 without a token', async () => {
    const res = await request(buildApp()).get('/api/v1/auth/me');

    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe('UNAUTHORIZED');
  });

  it('answers 401 for a token that does not verify', async () => {
    const res = await request(buildApp()).get('/api/v1/auth/me').set('Authorization', 'Bearer garbage');

    expect(res.status).toBe(401);
  });

  it('returns the signed-in user', async () => {
    const app = buildApp();
    const registered = await request(app).post('/api/v1/auth/register').send(newUser);

    const res = await request(app)
      .get('/api/v1/auth/me')
      .set('Authorization', `Bearer ${registered.body.data.token}`);

    expect(res.status).toBe(200);
    expect(res.body.data).toEqual({ id: 'user-1', email: 'asha@example.com', name: 'Asha' });
  });
});
