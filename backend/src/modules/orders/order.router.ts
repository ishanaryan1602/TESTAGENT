import { Router, type RequestHandler } from 'express';
import { validate } from '../../shared/middleware/validate.middleware';
import type { OrderController } from './order.controller';
import { createOrderBody, orderIdParams } from './order.schemas';

export function createOrderRouter(controller: OrderController, authenticate: RequestHandler): Router {
  const router = Router();
  // Orders belong to a user, so every route needs a signed-in user.
  router.use(authenticate);
  router.post('/', validate(createOrderBody), controller.create);
  router.get('/', controller.list);
  router.get('/:id', validate(orderIdParams, 'params'), controller.getById);
  return router;
}
