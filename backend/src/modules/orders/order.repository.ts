import type { PrismaClient } from '../../shared/prisma';
import type { NewOrder, Order, OrderRepository } from './order.types';

const ITEM_FIELDS = { select: { productId: true, quantity: true, unitPriceCents: true } } as const;

export class PrismaOrderRepository implements OrderRepository {
  constructor(private readonly prisma: PrismaClient) {}

  create({ items, ...order }: NewOrder): Promise<Order> {
    return this.prisma.order.create({
      data: { ...order, items: { create: items } },
      include: { items: ITEM_FIELDS },
    });
  }

  findByUser(userId: string): Promise<Order[]> {
    return this.prisma.order.findMany({
      where: { userId },
      include: { items: ITEM_FIELDS },
      orderBy: { createdAt: 'desc' },
    });
  }

  findById(id: string): Promise<Order | null> {
    return this.prisma.order.findUnique({ where: { id }, include: { items: ITEM_FIELDS } });
  }
}
