import type { PrismaClient } from '../../shared/prisma';
import { toProduct } from './product.mapper';
import type { Product, ProductRepository } from './product.types';

export class PrismaProductRepository implements ProductRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async findAll(): Promise<Product[]> {
    const rows = await this.prisma.product.findMany({ orderBy: { createdAt: 'asc' } });
    return rows.map(toProduct);
  }

  async findById(id: string): Promise<Product | null> {
    const row = await this.prisma.product.findUnique({ where: { id } });
    return row ? toProduct(row) : null;
  }

  async findByIds(ids: string[]): Promise<Product[]> {
    const rows = await this.prisma.product.findMany({ where: { id: { in: ids } } });
    return rows.map(toProduct);
  }
}
