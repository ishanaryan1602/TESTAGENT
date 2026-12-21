import type { RequestHandler } from 'express';
import { sendSuccess } from '../../shared/response';
import type { ProductService } from './product.service';

export class ProductController {
  constructor(private readonly service: ProductService) {}

  list: RequestHandler = async (_req, res) => {
    sendSuccess(res, await this.service.list());
  };

  getById: RequestHandler<{ id: string }> = async (req, res) => {
    sendSuccess(res, await this.service.getById(req.params.id));
  };
}
