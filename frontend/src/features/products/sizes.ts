// The cart has no variants yet, so sizes are only shown, like the colours.
const SIZES: Record<string, readonly string[]> = {
  Clothing: ['XS', 'S', 'M', 'L', 'XL'],
  Footwear: ['6', '7', '8', '9', '10', '11'],
};

export function sizesFor(category: string): readonly string[] {
  return SIZES[category] ?? [];
}
