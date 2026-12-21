import type { RequestHandler } from 'express';
import { StatusCodes } from 'http-status-codes';
import { sendSuccess } from '../../shared/response';
import type { CreateOrderInput } from './order.schemas';
import type { OrderService } from './order.service';

export class OrderController {
  constructor(private readonly service: OrderService) {}

  create: RequestHandler = async (req, res) => {
    const input: CreateOrderInput = req.body;
    sendSuccess(res, await this.service.create(res.locals.userId, input), StatusCodes.CREATED);
  };

  list: RequestHandler = async (_req, res) => {
    sendSuccess(res, await this.service.listForUser(res.locals.userId));
  };

  getById: RequestHandler<{ id: string }> = async (req, res) => {
    sendSuccess(res, await this.service.getForUser(res.locals.userId, req.params.id));
  };
}
