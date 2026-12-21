import type { ErrorRequestHandler } from 'express';
import { getReasonPhrase, StatusCodes } from 'http-status-codes';
import { AppError } from '../errors';
import type { Log } from '../logger';
import { moduleOf, routeOf } from '../request-context';
import { sendFailure } from '../response';

/** Anything that is not an AppError becomes a generic 500, so internal details never leak. */
function toAppError(err: unknown): AppError {
  if (err instanceof AppError) return err;

  // Errors from Express itself, such as a malformed JSON body, carry a 4xx status.
  if (
    typeof err === 'object' &&
    err !== null &&
    'status' in err &&
    typeof err.status === 'number'
  ) {
    if (err.status >= 400 && err.status < 500) {
      return new AppError(err.status, 'BAD_REQUEST', getReasonPhrase(err.status));
    }
  }

  return new AppError(StatusCodes.INTERNAL_SERVER_ERROR, 'INTERNAL_ERROR', 'Internal server error');
}

/** The single place where errors are logged and turned into the failure response. */
export function createErrorHandler(log: Log): ErrorRequestHandler {
  return (err, req, res, next) => {
    if (res.headersSent) {
      next(err);
      return;
    }

    const appError = toAppError(err);
    const original = err instanceof Error ? err : new Error(String(err));
    const isServerError = appError.statusCode >= StatusCodes.INTERNAL_SERVER_ERROR;

    const meta = {
      module: moduleOf(req),
      requestId: res.locals.requestId,
      method: req.method,
      route: routeOf(req),
      statusCode: appError.statusCode,
      code: appError.code,
    };

    // Client mistakes are warnings. Server faults are errors and keep the stack trace.
    if (isServerError) {
      log.error(original.message, { ...meta, stack: original.stack });
    } else {
      log.warn(original.message, meta);
    }

    sendFailure(res, appError.statusCode, {
      code: appError.code,
      message: appError.message,
      ...(appError.details && { details: appError.details }),
    });
  };
}
