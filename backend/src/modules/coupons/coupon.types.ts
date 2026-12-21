export interface Coupon {
  code: string;
  percentOff: number;
  active: boolean;
}

export interface CouponRepository {
  findByCode(code: string): Promise<Coupon | null>;
}
