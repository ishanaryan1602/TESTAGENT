import { afterEach, describe, expect, it, vi } from 'vitest';
import { saveToken } from '@/lib/session';
import { handleAuth } from './server';

vi.mock('@/lib/session', () => ({
  readToken: vi.fn().mockResolvedValue(undefined),
  saveToken: vi.fn().mockResolvedValue(undefined),
}));

const asha = { id: 'u1', email: 'asha@example.com', name: 'Asha' };
const login = () =>
  new Request('http://localhost/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email: asha.email, password: 'correct-horse' }),
  });

function mockApi(status: number, body: unknown) {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status })));
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

describe('handleAuth', () => {
  it('stores the token in the cookie and keeps it out of the response', async () => {
    mockApi(200, { success: true, data: { user: asha, token: 'secret-jwt' }, requestId: 'r1' });

    const res = await handleAuth(login(), 'login');
    const text = await res.text();

    expect(saveToken).toHaveBeenCalledWith('secret-jwt');
    expect(text).not.toContain('secret-jwt');
    expect(JSON.parse(text).data).toEqual(asha);
  });

  it('sets no cookie when the API refuses the login', async () => {
    vi.spyOn(console, 'log').mockImplementation(() => undefined);
    mockApi(401, {
      success: false,
      error: { code: 'UNAUTHORIZED', message: 'Invalid email or password' },
      requestId: 'r1',
    });

    const res = await handleAuth(login(), 'login');

    expect(res.status).toBe(401);
    expect(saveToken).not.toHaveBeenCalled();
  });
});
