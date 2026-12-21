import { Router } from 'express';

/** Every route under /api/v1. A breaking change gets a new folder (v2) instead of editing this one. */
export function createV1Router(routers: Record<string, Router>): Router {
  const router = Router();
  for (const [path, moduleRouter] of Object.entries(routers)) {
    router.use(`/${path}`, moduleRouter);
  }
  return router;
}
