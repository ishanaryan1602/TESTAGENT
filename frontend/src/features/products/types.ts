export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductSection {
  title: string;
  description: string;
  rows: { label: string; value: string }[];
}

/** A product exactly as the API sends it. If the API renames a field, it breaks here. */
export interface ApiProduct {
  id: string;
  name: string;
  description: string;
  priceCents: number;
  category: string;
  imageUrl: string | null;
  compareAtPriceCents: number | null;
  highlights: string[];
  images: string[];
  colors: ProductColor[];
  sections: ProductSection[];
}

/** A product as the UI uses it. */
export interface Product {
  id: string;
  name: string;
  description: string;
  priceCents: number;
  category: string;
  imageUrl: string;
  priceLabel: string;
  /** The old price, shown struck through, or null when the product is not discounted. */
  compareAtPriceLabel: string | null;
  /** How much cheaper the price is than the old price, in whole percent. Null without a discount. */
  discountPercent: number | null;
  highlights: string[];
  images: string[];
  colors: ProductColor[];
  sections: ProductSection[];
}
