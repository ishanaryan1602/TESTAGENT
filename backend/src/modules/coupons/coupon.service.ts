import { ValidationError } from '../../shared/errors';
import type { Coupon, CouponRepository } from './coupon.types';

/** Coupons have no routes of their own. The orders module uses this service at checkout. */
export class CouponService {
  constructor(private readonly repository: CouponRepository) {}

  /** A switched-off coupon is rejected. An unknown code is passed through as a plain miss. */
  async getActiveByCode(code: string): Promise<Coupon> {
    const coupon = await this.repository.findByCode(code);
    if (coupon && !coupon.active) {
      throw new ValidationError([
        { field: 'couponCode', issue: 'Coupon is invalid or no longer active' },
      ]);
    }
    return coupon as Coupon;
  }
}
