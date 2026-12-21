import type { Express } from 'express';
import { createV1Router } from './api/v1';
import { createApp } from './app';
import { AuthController } from './modules/auth/auth.controller';
import { PrismaAuthRepository } from './modules/auth/auth.repository';
import { createAuthRouter } from './modules/auth/auth.router';
import { BcryptPasswordHasher, JwtTokenService } from './modules/auth/auth.security';
import { AuthService } from './modules/auth/auth.service';
import { CouponService } from './modules/coupons/coupon.service';
import { PrismaCouponRepository } from './modules/coupons/coupon.repository';
import { HealthController } from './modules/health/health.controller';
import { createHealthRouter } from './modules/health/health.router';
import { HealthService } from './modules/health/health.service';
import { OrderController } from './modules/orders/order.controller';
import { PrismaOrderRepository } from './modules/orders/order.repository';
import { createOrderRouter } from './modules/orders/order.router';
import { OrderService } from './modules/orders/order.service';
import { ProductController } from './modules/products/product.controller';
import { PrismaProductRepository } from './modules/products/product.repository';
import { createProductRouter } from './modules/products/product.router';
import { ProductService } from './modules/products/product.service';
import { config } from './shared/config';
import { createAuthenticate } from './shared/middleware/authenticate.middleware';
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

  const authService = new AuthService(
    new PrismaAuthRepository(prisma),
    new BcryptPasswordHasher(),
    new JwtTokenService(config.JWT_SECRET, config.JWT_EXPIRES_IN_SECONDS),
  );
  const authController = new AuthController(authService);
  const authenticate = createAuthenticate(authService);

  const productService = new ProductService(new PrismaProductRepository(prisma));
  const productController = new ProductController(productService);

  const couponService = new CouponService(new PrismaCouponRepository(prisma));

  const orderService = new OrderService(new PrismaOrderRepository(prisma), productService, couponService);
  const orderController = new OrderController(orderService);

  const v1Router = createV1Router({
    health: createHealthRouter(healthController),
    auth: createAuthRouter(authController, authenticate),
    products: createProductRouter(productController),
    orders: createOrderRouter(orderController, authenticate),
  });

  const app = createApp({
    v1Router,
    getLogger,
    corsOrigin: config.CORS_ORIGIN,
    rateLimit: { windowMs: config.RATE_LIMIT_WINDOW_MS, limit: config.RATE_LIMIT_MAX },
  });

  return { app, close: () => prisma.$disconnect() };
}
