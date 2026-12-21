import { Router, type RequestHandler } from 'express';
import { validate } from '../../shared/middleware/validate.middleware';
import type { AuthController } from './auth.controller';
import { loginBody, registerBody } from './auth.schemas';

export function createAuthRouter(controller: AuthController, authenticate: RequestHandler): Router {
  const router = Router();
  router.post('/register', validate(registerBody), controller.register);
  router.post('/login', validate(loginBody), controller.login);
  router.get('/me', authenticate, controller.me);
  return router;
}
