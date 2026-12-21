import type { RequestHandler } from 'express';
import type { Log } from '../logger';
import { routeOf } from '../request-context';

/** Logs one line per request, after the response has been sent. */
export function createRequestLogger(log: Log): RequestHandler {
  return (req, res, next) => {
    const startedAt = Date.now();
    res.on('finish', () => {
      log.info('request completed', {
        requestId: res.locals.requestId,
        method: req.method,
        route: routeOf(req),
        statusCode: res.statusCode,
        durationMs: Date.now() - startedAt,
      });
    });
    next();
  };
}
