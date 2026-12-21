import 'server-only';
import type { ApiResponse, ApiResult } from './api-types';

const TIMEOUT_MS = 10_000;

export interface ApiRequestOptions {
  requestId: string;
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  token?: string;
}

/** The Express URL is a server-only variable, so it never reaches the browser. */
function apiBaseUrl(): string {
  const url = process.env.API_URL;
  if (!url) throw new Error('API_URL is not set');
  return url.replace(/\/$/, '');
}

function isApiResponse(value: unknown): value is ApiResponse<unknown> {
  return typeof value === 'object' && value !== null && 'success' in value && 'requestId' in value;
}

function upstreamFailure(code: string, message: string, requestId: string): ApiResult<never> {
  return { status: 502, body: { success: false, error: { code, message }, requestId } };
}

/** The only code that calls the Express API. It never throws: a failure comes back in the failure shape. */
export async function apiRequest<T>(
  path: string,
  { requestId, method = 'GET', body, token }: ApiRequestOptions,
): Promise<ApiResult<T>> {
  let response: Response;
  try {
    response = await fetch(`${apiBaseUrl()}/api/v1${path}`, {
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
  } catch {
    return upstreamFailure('UPSTREAM_UNAVAILABLE', 'The API could not be reached', requestId);
  }

  const parsed: unknown = await response.json().catch(() => null);
  if (!isApiResponse(parsed)) {
    return upstreamFailure('UPSTREAM_INVALID_RESPONSE', 'The API sent an unexpected response', requestId);
  }

  // The API's own envelope is trusted once it has the right shape. Reshaping happens in the BFF.
  return { status: response.status, body: parsed as ApiResponse<T> };
}
