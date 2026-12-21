// Written by hand, on purpose. If the API changes a field, nothing here updates by itself.
export interface ApiErrorDetail {
  field?: string;
  issue: string;
}

export interface ApiSuccess<T> {
  success: true;
  data: T;
  requestId: string;
}

export interface ApiFailure {
  success: false;
  error: { code: string; message: string; details?: ApiErrorDetail[] };
  requestId: string;
}

export type ApiResponse<T> = ApiSuccess<T> | ApiFailure;

/** What the API client returns: the HTTP status together with the body. */
export interface ApiResult<T> {
  status: number;
  body: ApiResponse<T>;
}

/** True when a parsed JSON value has the shape of the API's success or failure body. */
export function isApiResponse(value: unknown): value is ApiResponse<unknown> {
  return typeof value === 'object' && value !== null && 'success' in value && 'requestId' in value;
}
