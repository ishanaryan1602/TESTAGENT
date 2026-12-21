import type { PrismaClient } from '../../shared/prisma';
import type { Coupon, CouponRepository } from './coupon.types';

export class PrismaCouponRepository implements CouponRepository {
  constructor(private readonly prisma: PrismaClient) {}

  findByCode(code: string): Promise<Coupon | null> {
    return this.prisma.coupon.findUnique({ where: { code } });
  }
}
