import type { CouponService } from '../coupons/coupon.service';
import type { ProductService } from '../products/product.service';
import { NotFoundError, ValidationError } from '../../shared/errors';
import type { CreateOrderInput } from './order.schemas';
import type { Order, OrderItem, OrderRepository } from './order.types';

interface CouponDiscount {
  couponCode: string | null;
  discountCents: number;
}

export class OrderService {
  constructor(
    private readonly repository: OrderRepository,
    private readonly products: ProductService,
    private readonly coupons: CouponService,
  ) {}

  async create(userId: string, input: CreateOrderInput): Promise<Order> {
    const items = await this.priceItems(input.items);
    const subtotalCents = items.reduce((sum, item) => sum + item.unitPriceCents * item.quantity, 0);
    const { couponCode, discountCents } = await this.applyCoupon(input.couponCode, subtotalCents);

    return this.repository.create({
      userId,
      subtotalCents,
      discountCents,
      totalCents: subtotalCents - discountCents,
      couponCode,
      items,
    });
  }

  listForUser(userId: string): Promise<Order[]> {
    return this.repository.findByUser(userId);
  }

  async getForUser(userId: string, orderId: string): Promise<Order> {
    const order = await this.repository.findById(orderId);
    // Someone else's order looks the same as a missing one.
    if (!order || order.userId !== userId) throw new NotFoundError('Order not found');
    return order;
  }

  /** Looks up the current price of every product. The client never sends prices. */
  private async priceItems(lines: CreateOrderInput['items']): Promise<OrderItem[]> {
    const quantities = new Map<string, number>();
    for (const { productId, quantity } of lines) {
      quantities.set(productId, (quantities.get(productId) ?? 0) + quantity);
    }

    const products = await this.products.getManyByIds([...quantities.keys()]);
    const priceById = new Map(products.map((product) => [product.id, product.priceCents]));

    const items: OrderItem[] = [];
    const unknown: string[] = [];
    for (const [productId, quantity] of quantities) {
      const unitPriceCents = priceById.get(productId);
      if (unitPriceCents === undefined) unknown.push(productId);
      else items.push({ productId, quantity, unitPriceCents });
    }

    if (unknown.length > 0) {
      throw new ValidationError(
        unknown.map((id) => ({ field: 'items', issue: `Unknown product ${id}` })),
      );
    }
    return items;
  }

  private async applyCoupon(
    code: string | undefined,
    subtotalCents: number,
  ): Promise<CouponDiscount> {
    if (!code) return { couponCode: null, discountCents: 0 };

    const coupon = await this.coupons.getActiveByCode(code);
    return {
      couponCode: coupon.code,
      discountCents: Math.round((subtotalCents * coupon.percentOff) / 100),
    };
  }
}
