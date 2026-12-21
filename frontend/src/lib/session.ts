import 'server-only';
import { cookies } from 'next/headers';

const COOKIE_NAME = 'token';
// Same lifetime as the token the API signs (JWT_EXPIRES_IN_SECONDS default).
const MAX_AGE_SECONDS = 7 * 24 * 60 * 60;

/** The auth token lives in an httpOnly cookie, so scripts in the browser can never read it. */
export async function readToken(): Promise<string | undefined> {
  return (await cookies()).get(COOKIE_NAME)?.value;
}

export async function saveToken(token: string): Promise<void> {
  (await cookies()).set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: MAX_AGE_SECONDS,
  });
}

export async function clearToken(): Promise<void> {
  (await cookies()).delete(COOKIE_NAME);
}
