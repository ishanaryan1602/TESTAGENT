import { config } from './shared/config';
import { createPrisma } from './shared/prisma';

// A one-off script, so it talks to Prisma directly instead of going through the module repositories.

// Free photos from Pexels, in the order of the products below.
const BRAND = 'Linden & Co.';

const PEXELS_IDS = [
  [6046231, 12039633, 5746087, 37704850],
  [9088788, 8249067, 15476977, 19850116],
  [1456705, 29096399, 29096394, 40239444],
  [1188649, 7879832, 7879851, 11031198],
  [7417547, 37893956, 8457653, 16703772],
  [1112598, 284951, 38986380, 20398191],
] as const;

const pictures = (n: number): string[] =>
  PEXELS_IDS[n - 1].map(
    (id) =>
      `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800`,
  );

interface Details {
  design: string;
  dimensions: string;
  weight: string;
  details: string;
  care: string;
}

const sections = ({ design, dimensions, weight, details, care }: Details) => [
  {
    title: 'Design & Dimensions',
    description: design,
    rows: [
      { label: 'Brand', value: BRAND },
      { label: 'General Dimensions', value: dimensions },
      { label: 'Year', value: '2025' },
      { label: 'Weight', value: weight },
    ],
  },
  { title: 'Product Details', description: details, rows: [] },
  { title: 'Materials & Care', description: care, rows: [] },
  {
    title: 'Shipping & Returns',
    description: 'Orders leave our warehouse within one working day.',
    rows: [
      { label: 'Delivery', value: '3 to 5 working days' },
      { label: 'Returns', value: 'Free within 7 days' },
      { label: 'Warranty', value: '1 year' },
    ],
  },
];

const products = [
  {
    name: 'Classic Tee',
    category: 'Clothing',
    highlights: [
      'Soft combed cotton that stays comfortable all day',
      'Relaxed fit with dropped shoulders and a slightly longer body',
      'Pre-washed to limit shrinking after the first wash',
      'Taped neck seam that keeps its shape wash after wash',
    ],
    description: 'Soft cotton t-shirt in a relaxed fit.',
    priceCents: 129900,
    compareAtPriceCents: 159900,
    imageUrl: pictures(1)[0],
    images: pictures(1),
    colors: [
      { name: 'Chalk', hex: '#e9e6df' },
      { name: 'Ink', hex: '#22252b' },
      { name: 'Navy', hex: '#1e3a5f' },
    ],
    sections: sections({
      design:
        'A relaxed crew-neck tee with dropped shoulders and a slightly longer body, cut to sit loose without looking oversized.',
      dimensions: 'Chest 56 cm, length 72 cm',
      weight: '190 g',
      details:
        'Pre-washed to keep its shape, with a double-stitched hem and a taped neck seam that stays flat after many washes.',
      care: '100% combed cotton. Machine wash cold with similar colours, tumble dry low and do not bleach.',
    }),
  },
  {
    name: 'Canvas Backpack',
    category: 'Bags',
    highlights: [
      'Padded sleeve that fits a 15 inch laptop',
      'Waxed cotton canvas that sheds light rain',
      'Two side pockets for a bottle and an umbrella',
      'Metal zips and reinforced shoulder straps',
    ],
    description: 'Everyday backpack with a padded laptop sleeve.',
    priceCents: 249900,
    compareAtPriceCents: null,
    imageUrl: pictures(2)[0],
    images: pictures(2),
    colors: [
      { name: 'Sand', hex: '#c8b58f' },
      { name: 'Olive', hex: '#5b6340' },
    ],
    sections: sections({
      design:
        'A top-loading daypack with one large compartment, a front pocket and padded straps that spread the weight across the shoulders.',
      dimensions: 'H 46 cm, W 30 cm, D 14 cm',
      weight: '780 g',
      details:
        'The padded sleeve fits a 15 inch laptop. Two side pockets hold a bottle, and the zips are metal.',
      care: 'Waxed cotton canvas with a cotton lining. Spot clean with a damp cloth and air dry.',
    }),
  },
  {
    name: 'Running Shoes',
    category: 'Footwear',
    highlights: [
      'Cushioned midsole for longer runs on the road',
      'Breathable knit upper that keeps feet cool',
      'Rubber outsole with a grip pattern for wet roads',
      'Rocker-shaped sole for a smooth stride',
    ],
    description: 'Lightweight shoes with a cushioned sole.',
    priceCents: 399900,
    compareAtPriceCents: 449900,
    imageUrl: pictures(3)[0],
    images: pictures(3),
    colors: [
      { name: 'Cloud', hex: '#d9dde3' },
      { name: 'Volt', hex: '#c6e04a' },
      { name: 'Black', hex: '#1b1b1b' },
    ],
    sections: sections({
      design:
        'A neutral road shoe with a rocker-shaped sole that keeps the stride smooth over longer runs.',
      dimensions: 'Heel drop 8 mm, stack 32 mm',
      weight: '260 g (UK 8)',
      details:
        'A breathable knit upper, a cushioned midsole and a rubber outsole with a grip pattern for wet roads.',
      care: 'Knit mesh upper and foam midsole. Brush off dry dirt, wash by hand with mild soap and dry away from heat.',
    }),
  },
  {
    name: 'Steel Water Bottle',
    category: 'Drinkware',
    highlights: [
      'Double-wall steel keeps drinks cold for 24 hours and hot for 12',
      'Silicone-sealed cap that does not leak in a bag',
      '750 ml capacity with a wide mouth for ice',
      'Loop cap that clips to a bag or belt',
    ],
    description: 'Insulated bottle that keeps drinks cold for 24 hours.',
    priceCents: 79900,
    compareAtPriceCents: null,
    imageUrl: pictures(4)[0],
    images: pictures(4),
    colors: [
      { name: 'Steel', hex: '#b8bec6' },
      { name: 'Forest', hex: '#2f4a3a' },
    ],
    sections: sections({
      design:
        'A slim double-wall bottle with a wide mouth for ice and a loop cap that clips to a bag.',
      dimensions: 'H 26 cm, diameter 7 cm, 750 ml',
      weight: '380 g',
      details:
        'Keeps drinks cold for 24 hours and hot for 12. The cap seals with a silicone ring and does not leak.',
      care: '18/8 stainless steel with a powder-coated finish. Hand wash, and keep it out of the dishwasher.',
    }),
  },
  {
    name: 'Wireless Earbuds',
    category: 'Electronics',
    highlights: [
      'Active noise reduction for trains, offices and streets',
      '8 hours of playback and 24 more from the charging case',
      'Bluetooth 5.3 for a steady connection',
      'Splash resistant for workouts and light rain',
      'USB-C charging',
    ],
    description: 'Bluetooth earbuds with a charging case.',
    priceCents: 299900,
    compareAtPriceCents: 349900,
    imageUrl: pictures(5)[0],
    images: pictures(5),
    colors: [
      { name: 'Graphite', hex: '#33363b' },
      { name: 'Pearl', hex: '#ecebe6' },
    ],
    sections: sections({
      design:
        'Small in-ear buds that sit flush, with a case that fits in a coin pocket and charges over USB-C.',
      dimensions: 'Case 52 x 48 x 24 mm',
      weight: '48 g with case',
      details:
        'Bluetooth 5.3, active noise reduction, and 8 hours of playback with 24 more from the case.',
      care: 'Splash resistant, not waterproof. Wipe the buds with a dry cloth and keep the charging contacts clean.',
    }),
  },
  {
    name: 'Desk Lamp',
    category: 'Home',
    highlights: [
      'Five brightness levels set with a touch strip',
      'Three colour temperatures from warm to daylight',
      'Flexible neck that bends over a desk or a page',
      'Weighted base that stays put',
      'Low-profile design that suits small desks',
    ],
    description: 'Dimmable LED lamp with a flexible neck.',
    priceCents: 149900,
    compareAtPriceCents: null,
    imageUrl: pictures(6)[0],
    images: pictures(6),
    colors: [
      { name: 'White', hex: '#f2f2ef' },
      { name: 'Brass', hex: '#b08d57' },
      { name: 'Black', hex: '#202020' },
    ],
    sections: sections({
      design:
        'A low-profile lamp on a weighted base, with a neck that bends to throw light across a desk or onto a page.',
      dimensions: 'H 42 cm, base diameter 14 cm',
      weight: '920 g',
      details:
        'Five brightness levels and three colour temperatures from warm to daylight, set with a touch strip on the base.',
      care: 'Aluminium body with a silicone-coated neck. Unplug and wipe with a dry cloth, never with water.',
    }),
  },
];

const coupons = [
  { code: 'SAVE10', percentOff: 10, active: true },
  { code: 'WELCOME20', percentOff: 20, active: true },
  { code: 'EXPIRED50', percentOff: 50, active: false },
];

async function main(): Promise<void> {
  const prisma = createPrisma(config.DATABASE_URL);
  try {
    for (const coupon of coupons) {
      await prisma.coupon.upsert({ where: { code: coupon.code }, update: coupon, create: coupon });
    }
    // Match by name, so running the seed twice updates products and never duplicates them.
    for (const product of products) {
      const { count } = await prisma.product.updateMany({
        where: { name: product.name },
        data: product,
      });
      if (count === 0) await prisma.product.create({ data: product });
    }
    console.log('Seed finished');
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
