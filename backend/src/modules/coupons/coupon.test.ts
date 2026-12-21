import { describe, expect, it } from 'vitest';
import { ValidationError } from '../../shared/errors';
import { CouponService } from './coupon.service';
import type { Coupon, CouponRepository } from './coupon.types';

const coupons: Coupon[] = [
  { code: 'SAVE10', percentOff: 10, active: true },
  { code: 'OLD50', percentOff: 50, active: false },
];

const service = new CouponService({
  findByCode: (code) => Promise.resolve(coupons.find((c) => c.code === code) ?? null),
} satisfies CouponRepository);

describe('CouponService', () => {
  it('returns an active coupon', async () => {
    expect(await service.getActiveByCode('SAVE10')).toEqual(coupons[0]);
  });

  it('rejects an unknown code and an inactive one with the same error', async () => {
    await expect(service.getActiveByCode('NOPE')).rejects.toBeInstanceOf(ValidationError);
    await expect(service.getActiveByCode('OLD50')).rejects.toBeInstanceOf(ValidationError);
  });
});
