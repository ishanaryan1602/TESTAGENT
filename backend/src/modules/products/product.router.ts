import { Router } from 'express';
import { validate } from '../../shared/middleware/validate.middleware';
import type { ProductController } from './product.controller';
import { productIdParams } from './product.schemas';

export function createProductRouter(controller: ProductController): Router {
  const router = Router();
  router.get('/', controller.list);
  router.get('/:id', validate(productIdParams, 'params'), controller.getById);
  return router;
}
