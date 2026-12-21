import type { Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import type { ErrorDetail } from './errors';

export interface SuccessBody<T> {
  success: true;
  data: T;
  requestId: string;
}

export interface FailureBody {
  success: false;
  error: { code: string; message: string; details?: ErrorDetail[] };
  requestId: string;
}

/** The only way a controller sends a success response. */
export function sendSuccess<T>(res: Response, data: T, status: number = StatusCodes.OK): void {
  const body: SuccessBody<T> = { success: true, data, requestId: res.locals.requestId };
  res.status(status).json(body);
}

/** The only way a failure response is sent. Called by the error handler. */
export function sendFailure(res: Response, status: number, error: FailureBody['error']): void {
  const body: FailureBody = { success: false, error, requestId: res.locals.requestId };
  res.status(status).json(body);
}
