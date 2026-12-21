import 'server-only';
import { randomUUID } from 'node:crypto';
import type { BffContext } from './bff';
import { readToken } from './session';

const VALID_REQUEST_ID = /^[\w-]{8,64}$/;

/** Builds the context for one route handler: request id (kept if the browser sent one) and token. */
export async function createContext(
  req: Request,
  module: string,
  route: string,
): Promise<BffContext> {
  const sent = req.headers.get('x-request-id');
  return {
    requestId: sent && VALID_REQUEST_ID.test(sent) ? sent : randomUUID(),
    token: await readToken(),
    module,
    method: req.method,
    route,
  };
}
