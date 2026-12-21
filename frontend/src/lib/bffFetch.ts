import { isApiResponse, type ApiResponse } from './api-types';

/** The only way the browser talks to the server. It never throws: a failure comes back in the failure shape. */
export async function callBff<T>(
  path: string,
  { method = 'POST', body }: { method?: 'GET' | 'POST'; body?: unknown } = {},
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(path, {
      method,
      headers: { 'content-type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const parsed: unknown = await response.json();
    if (isApiResponse(parsed)) return parsed as ApiResponse<T>;
  } catch {
    // Handled below, in the same way as a reply with the wrong shape.
  }

  return {
    success: false,
    error: { code: 'NETWORK_ERROR', message: 'Could not reach the server. Please try again.' },
    requestId: '',
  };
}
