import { NextResponse } from 'next/server';
import { getLogger } from '@/lib/logger';
import { createContext } from '@/lib/request-context';

const log = getLogger('client');
const text = (value: unknown, max: number): string | undefined =>
  typeof value === 'string' ? value.slice(0, max) : undefined;

/** Receives errors from reportError() in the browser and writes them to the server log. */
export async function POST(req: Request) {
  const ctx = await createContext(req, 'client', '/api/log');
  const body: unknown = await req.json().catch(() => null);
  const input = typeof body === 'object' && body !== null ? (body as Record<string, unknown>) : {};

  const message = text(input.message, 500);
  if (!message) {
    return NextResponse.json(
      {
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Invalid request body', details: [{ field: 'message', issue: 'Required' }] },
        requestId: ctx.requestId,
      },
      { status: 400 },
    );
  }

  log.error(message, {
    requestId: ctx.requestId,
    method: ctx.method,
    route: text(input.url, 200),
    source: text(input.source, 50),
    stack: text(input.stack, 4000),
  });
  return NextResponse.json({ success: true, data: { accepted: true }, requestId: ctx.requestId }, { status: 202 });
}
