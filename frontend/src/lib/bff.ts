import 'server-only';
import { NextResponse } from 'next/server';
import type { ApiResult } from './api-types';
import { getLogger } from './logger';

/** What a route handler knows about the request it is serving. */
export interface BffContext {
  requestId: string;
  token?: string;
  module: string;
  method: string;
  /** The route pattern, such as /api/products/[id], so errors group by route and not by id. */
  route: string;
}

/**
 * Turns the API result into the browser response. The body keeps the API's shape.
 * Failures are logged once, with the same fields as the backend's error lines.
 */
export function respond<T>(ctx: BffContext, result: ApiResult<T>): NextResponse;
export function respond<T, U>(ctx: BffContext, result: ApiResult<T>, reshape: (data: T) => U): NextResponse;
export function respond<T, U>(
  ctx: BffContext,
  result: ApiResult<T>,
  reshape?: (data: T) => U,
): NextResponse {
  const { status, body } = result;

  if (!body.success) {
    const log = getLogger(ctx.module);
    const meta = {
      requestId: ctx.requestId,
      method: ctx.method,
      route: ctx.route,
      statusCode: status,
      code: body.error.code,
    };
    if (status >= 500) log.error(body.error.message, meta);
    else log.warn(body.error.message, meta);
    return NextResponse.json(body, { status });
  }

  const data = reshape ? reshape(body.data) : body.data;
  return NextResponse.json({ ...body, data }, { status });
}
