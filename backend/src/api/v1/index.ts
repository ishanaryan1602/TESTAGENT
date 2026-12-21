import { Router } from 'express';

export interface V1Routers {
  health: Router;
}

/** Every route under /api/v1. A breaking change gets a new folder (v2) instead of editing this one. */
export function createV1Router(routers: V1Routers): Router {
  const router = Router();
  router.use('/health', routers.health);
  return router;
}
