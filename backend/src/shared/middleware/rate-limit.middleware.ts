import type { RequestHandler } from 'express';
import { rateLimit } from 'express-rate-limit';
import { StatusCodes } from 'http-status-codes';
import { AppError } from '../errors';

export interface RateLimitOptions {
  windowMs: number;
  limit: number;
}

export function createRateLimiter({ windowMs, limit }: RateLimitOptions): RequestHandler {
  return rateLimit({
    windowMs,
    limit,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    // Hand over to the error handler so the response has the same shape as every other failure.
    handler: (_req, _res, next) =>
      next(new AppError(StatusCodes.TOO_MANY_REQUESTS, 'RATE_LIMITED', 'Too many requests')),
  });
}
