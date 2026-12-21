import { NextResponse } from 'next/server';
import { createContext } from '@/lib/request-context';
import { clearToken } from '@/lib/session';

export async function POST(req: Request) {
  const ctx = await createContext(req, 'auth', '/api/auth/logout');
  await clearToken();
  return NextResponse.json({ success: true, data: { loggedOut: true }, requestId: ctx.requestId });
}
