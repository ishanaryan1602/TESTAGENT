import { callBff } from '@/lib/bffFetch';
import type { Order, PlaceOrderRequest } from './types';

// Browser side: calls the Next.js route handler, never the Express API.
export const placeOrder = (request: PlaceOrderRequest) =>
  callBff<Order>('/api/orders', { body: request });
