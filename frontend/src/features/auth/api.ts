import { callBff } from '@/lib/bffFetch';
import type { AuthFields, AuthMode, AuthUser } from './types';

// Browser side: these functions call the Next.js route handlers, never the Express API.
export const authenticate = (mode: AuthMode, fields: AuthFields) =>
  callBff<AuthUser>(`/api/auth/${mode}`, { body: fields });

export const logout = () => callBff<{ loggedOut: true }>('/api/auth/logout');
