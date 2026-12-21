import 'server-only';
import { isApiResponse, type ApiResponse, type ApiResult } from './api-types';
import { getLogger } from './logger';

const TIMEOUT_MS = 10_000;
const log = getLogger('api-client');

export interface ApiRequestOptions {
  requestId: string;
  /** The BFF context carries the browser's method as a plain string, and the context is passed in as the options. */
  method?: string;
  body?: unknown;
  token?: string;
}

/** The Express URL is a server-only variable, so it never reaches the browser. */
function apiBaseUrl(): string {
  const url = process.env.API_URL;
  if (!url) throw new Error('API_URL is not set');
  return url.replace(/\/$/, '');
}

function upstreamFailure(code: string, message: string, requestId: string): ApiResult<never> {
  return { status: 502, body: { success: false, error: { code, message }, requestId } };
}

/** The only code that calls the Express API. It never throws: a failure comes back in the failure shape. */
export async function apiRequest<T>(
  path: string,
  { requestId, method = 'GET', body, token }: ApiRequestOptions,
): Promise<ApiResult<T>> {
  // Outside the try on purpose: a missing API_URL is a setup mistake and must fail loudly.
  const url = `${apiBaseUrl()}/api/v1${path}`;

  let response: Response;
  try {
    response = await fetch(url, {
      method,
      headers: {
        'content-type': 'application/json',
        'x-request-id': requestId,
        ...(token && { authorization: `Bearer ${token}` }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: 'no-store',
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch (error) {
    // The browser only gets a generic message. The real reason (refused, timed out, DNS) goes to the log.
    const cause = error instanceof Error ? (error.cause ?? error) : error;
    log.error('API request failed', {
      requestId,
      method,
      route: path,
      code: 'UPSTREAM_UNAVAILABLE',
      cause: cause instanceof Error ? `${cause.name}: ${cause.message}` : String(cause),
    });
    return upstreamFailure('UPSTREAM_UNAVAILABLE', 'The API could not be reached', requestId);
  }

  const parsed: unknown = await response.json().catch(() => null);
  if (!isApiResponse(parsed)) {
    return upstreamFailure(
      'UPSTREAM_INVALID_RESPONSE',
      'The API sent an unexpected response',
      requestId,
    );
  }

  // The API's own envelope is trusted once it has the right shape. Reshaping happens in the BFF.
  return { status: response.status, body: parsed as ApiResponse<T> };
}
