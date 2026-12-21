import type { Request } from 'express';

/** The route pattern (for example /api/v1/products/:id), so errors group by route and not by id. */
export function routeOf(req: Request): string {
  const routePath: unknown = req.route?.path;
  const urlPath = req.originalUrl.split('?')[0] ?? '';

  // No matching route (a 404), so the URL is all we have.
  if (typeof routePath !== 'string') return urlPath || '/';

  // Express clears baseUrl once a router has finished, so rebuild the mount prefix from the URL.
  const urlParts = urlPath.split('/').filter(Boolean);
  const routeParts = routePath.split('/').filter(Boolean);
  const prefix = urlParts.slice(0, urlParts.length - routeParts.length);
  return `/${[...prefix, ...routeParts].join('/')}`;
}

/** The feature name taken from /api/v1/<module>/..., or "http" when no route matched. */
export function moduleOf(req: Request): string {
  if (!req.route) return 'http';
  return req.originalUrl.split('?')[0]?.split('/')[3] || 'http';
}
