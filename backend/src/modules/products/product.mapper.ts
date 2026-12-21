import { z } from 'zod';
import type { Product } from './product.types';

const colorsSchema = z.array(z.object({ name: z.string(), hex: z.string() }));
const sectionsSchema = z.array(
  z.object({
    title: z.string(),
    description: z.string(),
    rows: z.array(z.object({ label: z.string(), value: z.string() })),
  }),
);

/** A row as the database returns it. The JSON columns are unchecked until they pass through here. */
export type ProductRow = Omit<Product, 'colors' | 'sections' | 'features'> & {
  highlights: string[];
  colors: unknown;
  sections: unknown;
};

export function toProduct({ highlights, ...row }: ProductRow): Product {
  return {
    ...row,
    features: highlights,
    colors: colorsSchema.parse(row.colors),
    sections: sectionsSchema.parse(row.sections),
  };
}
