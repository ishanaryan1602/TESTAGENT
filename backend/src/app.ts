import cors from 'cors';
import express, { type Express, type Router } from 'express';
import helmet from 'helmet';
import { createErrorHandler } from './shared/middleware/error-handler.middleware';
import { notFound } from './shared/middleware/not-found.middleware';
import {
  createRateLimiter,
  type RateLimitOptions,
} from './shared/middleware/rate-limit.middleware';
import { requestId } from './shared/middleware/request-id.middleware';
import { createRequestLogger } from './shared/middleware/request-logger.middleware';
import type { Log } from './shared/logger';

export interface AppDeps {
  v1Router: Router;
  getLogger: (module: string) => Log;
  corsOrigin: string;
  rateLimit: RateLimitOptions;
}

export function createApp({ v1Router, getLogger, corsOrigin, rateLimit }: AppDeps): Express {
  const app = express();

  app.use(requestId);
  app.use(helmet());
  app.use(cors({ origin: corsOrigin }));
  app.use(createRequestLogger(getLogger('http')));
  app.use(createRateLimiter(rateLimit));
  app.use(express.json({ limit: '100kb' }));

  app.use('/api/v1', v1Router);

  app.use(notFound);
  app.use(createErrorHandler(getLogger('http')));

  return app;
}
