export interface ProductColor {
  name: string;
  hex: string;
}

/** One block of the product page, such as "Materials & Care". */
export interface ProductSection {
  title: string;
  description: string;
  rows: { label: string; value: string }[];
}

export interface Product {
  id: string;
  name: string;
  description: string;
  priceCents: number;
  category: string;
  imageUrl: string | null;
  /** The price before a discount, shown struck through next to priceCents. */
  compareAtPriceCents: number | null;
  /** The "About this item" bullet points. */
  highlights: string[];
  images: string[];
  colors: ProductColor[];
  sections: ProductSection[];
}

export interface ProductRepository {
  findAll(): Promise<Product[]>;
  findById(id: string): Promise<Product | null>;
  findByIds(ids: string[]): Promise<Product[]>;
}
