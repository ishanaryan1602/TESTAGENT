/** A product exactly as the API sends it. If the API renames a field, it breaks here. */
export interface ApiProduct {
  id: string;
  name: string;
  description: string;
  priceCents: number;
  imageUrl: string | null;
}

/** A product as the UI uses it. */
export interface Product {
  id: string;
  name: string;
  description: string;
  priceCents: number;
  imageUrl: string;
  priceLabel: string;
}
