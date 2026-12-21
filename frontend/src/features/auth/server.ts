import 'server-only';
import type { NextResponse } from 'next/server';
import { apiRequest } from '@/lib/apiClient';
import { logFailure, respond } from '@/lib/bff';
import { createContext, createPageContext } from '@/lib/request-context';
import { saveToken } from '@/lib/session';
import type { ApiAuthResult, AuthMode, AuthUser } from './types';

export function toAuthUser(user: AuthUser): AuthUser {
  return { id: user.id, email: user.email, name: user.name };
}

/** The signed-in user for this request, or null. Called by the layout and by pages that need a user. */
export async function getCurrentUser(): Promise<AuthUser | null> {
  const ctx = await createPageContext('auth', '/');
  if (!ctx.token) return null;

  const result = await apiRequest<AuthUser>('/auth/me', ctx);
  if (!result.body.success) {
    // A 401 only means the token expired. Anything else is worth a log line.
    if (result.status !== 401) logFailure(ctx, result);
    return null;
  }
  return toAuthUser(result.body.data);
}

/** Login and register share one handler. The token goes into the cookie and never into the response. */
export async function handleAuth(req: Request, mode: AuthMode): Promise<NextResponse> {
  const ctx = await createContext(req, 'auth', `/api/auth/${mode}`);
  const body: unknown = await req.json().catch(() => undefined);

  const result = await apiRequest<ApiAuthResult>(`/auth/${mode}`, { ...ctx, method: 'POST', body });
  if (result.body.success) await saveToken(result.body.data.token);

  return respond(ctx, result, ({ user }) => toAuthUser(user));
}
