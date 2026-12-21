import 'server-only';
import type { NextResponse } from 'next/server';
import { apiRequest } from '@/lib/apiClient';
import { respond } from '@/lib/bff';
import { formatPrice } from '@/lib/format';
import { createContext } from '@/lib/request-context';
import type { ApiOrder, Order } from './types';

export function toOrder(order: ApiOrder): Order {
  return {
    id: order.id,
    status: order.status,
    couponCode: order.couponCode,
    subtotalLabel: formatPrice(order.subtotalCents),
    discountLabel: order.discountCents > 0 ? formatPrice(order.discountCents) : null,
    totalLabel: formatPrice(order.totalCents),
  };
}

/** The browser sends the cart. The API validates it and prices it from the catalogue. */
export async function handleCreateOrder(req: Request): Promise<NextResponse> {
  const ctx = await createContext(req, 'orders', '/api/orders');
  const body: unknown = await req.json().catch(() => undefined);

  const result = await apiRequest<ApiOrder>('/orders', { ...ctx, method: 'POST', body });
  return respond(ctx, result, toOrder);
}
