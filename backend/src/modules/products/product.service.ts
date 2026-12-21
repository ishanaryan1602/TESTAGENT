import { NotFoundError } from '../../shared/errors';
import type { Product, ProductRepository } from './product.types';

export class ProductService {
  constructor(private readonly repository: ProductRepository) {}

  list(): Promise<Product[]> {
    return this.repository.findAll();
  }

  async getById(id: string): Promise<Product> {
    const product = await this.repository.findById(id);
    if (!product) throw new NotFoundError('Product not found');
    return product;
  }

  /** Used by the orders module. Ids that do not exist are simply missing from the result. */
  getManyByIds(ids: string[]): Promise<Product[]> {
    return this.repository.findByIds(ids);
  }
}
