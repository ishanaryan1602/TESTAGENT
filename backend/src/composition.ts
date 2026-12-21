import type { Express } from 'express';
import { createV1Router } from './api/v1';
import { createApp } from './app';
import { HealthController } from './modules/health/health.controller';
import { createHealthRouter } from './modules/health/health.router';
import { HealthService } from './modules/health/health.service';
import { ProductController } from './modules/products/product.controller';
import { PrismaProductRepository } from './modules/products/product.repository';
import { createProductRouter } from './modules/products/product.router';
import { ProductService } from './modules/products/product.service';
import { config } from './shared/config';
import { getLogger } from './shared/logger';
import { createPrisma } from './shared/prisma';

export interface Composed {
  app: Express;
  /** Releases the database connections. Called once during shutdown. */
  close: () => Promise<void>;
}

/** The one place where classes are created and connected to each other. */
export function composeApp(): Composed {
  const prisma = createPrisma(config.DATABASE_URL);
  const healthController = new HealthController(new HealthService());

  const productService = new ProductService(new PrismaProductRepository(prisma));
  const productController = new ProductController(productService);

  const v1Router = createV1Router({
    health: createHealthRouter(healthController),
    products: createProductRouter(productController),
  });

  const app = createApp({
    v1Router,
    getLogger,
    corsOrigin: config.CORS_ORIGIN,
    rateLimit: { windowMs: config.RATE_LIMIT_WINDOW_MS, limit: config.RATE_LIMIT_MAX },
  });

  return { app, close: () => prisma.$disconnect() };
}
