/** An order as the API sends it. The line items are not shown yet, so they are not listed. */
export interface ApiOrder {
  id: string;
  status: 'PENDING' | 'PAID' | 'CANCELLED';
  subtotalCents: number;
  discountCents: number;
  totalCents: number;
  couponCode: string | null;
}

/** An order as the UI uses it. */
export interface Order {
  id: string;
  status: ApiOrder['status'];
  couponCode: string | null;
  subtotalLabel: string;
  /** Null when no coupon was used. */
  discountLabel: string | null;
  totalLabel: string;
}

export interface PlaceOrderRequest {
  items: { productId: string; quantity: number }[];
  couponCode?: string;
}
