import type { RequestHandler } from 'express';
import { sendSuccess } from '../../shared/response';
import type { HealthService } from './health.service';

export class HealthController {
  constructor(private readonly service: HealthService) {}

  check: RequestHandler = (_req, res) => {
    sendSuccess(res, this.service.check());
  };
}
