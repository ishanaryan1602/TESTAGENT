export interface CartItem {
  productId: string;
  name: string;
  priceCents: number;
  quantity: number;
}

/** What the cart needs to know about a product when it is added. */
export interface CartProduct {
  id: string;
  name: string;
  priceCents: number;
}
