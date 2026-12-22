import { config } from './shared/config';
import { createPrisma } from './shared/prisma';

// A one-off script, so it talks to Prisma directly instead of going through the module repositories.

const BRAND = 'Linden & Co.';

// Landscape photos only. Every id is used once, so no picture repeats across products.
const PHOTO_IDS = [
  [10, 11, 13, 14],
  [15, 16, 17, 18],
  [19, 28, 29, 37],
  [38, 12, 43, 47],
  [58, 59, 62, 63],
] as const;

const pictures = (n: number): string[] =>
  (PHOTO_IDS[n - 1] ?? []).map((id) => `https://picsum.photos/id/${id}/1200/800`);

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
    imageUrl: pictures(5)[0],
    images: pictures(5),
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

// The rest of the catalogue is written as short rows and expanded below, so the shop has
// thirty products without thirty long entries. Prices are in rupees.
interface CatalogueRow {
  name: string;
  category: string;
  price: number;
  compareAt?: number;
  colors: [name: string, hex: string][];
  summary: string;
  highlights: [string, string, string];
  dimensions: string;
  weight: string;
  details: string;
}

const CARE: Record<string, string> = {
  Clothing:
    'Machine wash cold with similar colours, then dry flat or tumble dry low. Iron on a low heat.',
  Bags: 'Wipe clean with a damp cloth and let it air dry. Keep it away from direct heat and long sun.',
  Footwear:
    'Brush off dirt and wipe with a damp cloth. Let them dry at room temperature, away from heaters.',
  Drinkware:
    'Hand wash with warm soapy water and dry before storing. Keep it out of the microwave.',
  Home: 'Dust with a soft dry cloth. Spot clean only, and keep it away from damp corners.',
};

// Landscape photos only, four to a product. Every id is used once, so no picture repeats.
const CATALOGUE_PHOTO_IDS = [
  27, 44, 46, 49, 50, 51, 52, 54, 66, 69, 70, 71, 74, 77, 81, 83, 85, 87, 89, 92, 93, 100, 107, 108,
  109, 110, 112, 114, 116, 118, 121, 124, 125, 126, 127, 128, 130, 131, 132, 135, 136, 141, 142,
  144, 151, 154, 155, 162, 164, 165, 166, 168, 169, 170, 172, 173, 174, 176, 177, 179, 182, 184,
  185, 186, 187, 188, 190, 191, 194, 196, 197, 198, 199, 200, 202, 203, 204, 206, 213, 215, 216,
  217, 218, 219, 222, 227, 228, 229, 231, 235, 236, 241, 243, 244, 247, 251, 254, 255, 256, 258,
];

const catalogue: CatalogueRow[] = [
  {
    name: 'Linen Overshirt',
    category: 'Clothing',
    price: 2499,
    compareAt: 2999,
    colors: [
      ['Sand', '#d8cdb8'],
      ['Olive', '#6b6f4a'],
    ],
    summary: 'A light linen overshirt that works as a shirt or a jacket.',
    highlights: [
      'Breathable washed linen for warm days',
      'Two chest pockets with button flaps',
      'Relaxed straight cut with a slightly longer back',
    ],
    dimensions: 'Chest 56 cm, length 74 cm (size M)',
    weight: '420 g',
    details: 'Garment washed for a soft hand feel. Corozo-style buttons and a curved hem.',
  },
  {
    name: 'Merino Crew Sweater',
    category: 'Clothing',
    price: 3499,
    colors: [
      ['Oat', '#e3dccb'],
      ['Charcoal', '#3b3d42'],
      ['Forest', '#2f4a3b'],
    ],
    summary: 'A fine merino sweater that keeps warm without bulk.',
    highlights: [
      '100% merino wool, soft against the skin',
      'Ribbed collar, cuffs and hem that hold their shape',
      'Fine knit that layers under a jacket',
    ],
    dimensions: 'Chest 54 cm, length 68 cm (size M)',
    weight: '380 g',
    details:
      'Knitted in a mid weight gauge. Naturally odour resistant, so it needs washing less often.',
  },
  {
    name: 'Denim Jacket',
    category: 'Clothing',
    price: 3999,
    compareAt: 4599,
    colors: [
      ['Indigo', '#2b3a55'],
      ['Washed Blue', '#6f8aa8'],
    ],
    summary: 'A classic denim jacket in a sturdy mid weight cotton.',
    highlights: [
      'Heavy cotton denim that softens with wear',
      'Two chest pockets and two side pockets',
      'Metal buttons and a regular fit',
    ],
    dimensions: 'Chest 58 cm, length 64 cm (size M)',
    weight: '780 g',
    details: 'Stonewashed for a lived-in look from day one. Reinforced seams at the stress points.',
  },
  {
    name: 'Cargo Shorts',
    category: 'Clothing',
    price: 1799,
    colors: [
      ['Khaki', '#a89b78'],
      ['Black', '#1f2124'],
    ],
    summary: 'Cotton cargo shorts with room for a phone and keys.',
    highlights: [
      'Twill cotton that holds its shape',
      'Six pockets, two with snap closures',
      'Drawcord waist for an easy fit',
    ],
    dimensions: 'Waist 80 cm, length 48 cm (size M)',
    weight: '360 g',
    details: 'Cut just above the knee. Garment dyed for a soft, slightly faded colour.',
  },
  {
    name: 'Hooded Sweatshirt',
    category: 'Clothing',
    price: 2199,
    compareAt: 2699,
    colors: [
      ['Heather Grey', '#b4b6b8'],
      ['Midnight', '#1d2433'],
      ['Brick', '#8a4b3a'],
    ],
    summary: 'A brushed fleece hoodie for cool evenings.',
    highlights: [
      'Brushed fleece lining that stays warm',
      'Adjustable hood with a flat drawcord',
      'Kangaroo pocket and ribbed cuffs',
    ],
    dimensions: 'Chest 58 cm, length 70 cm (size M)',
    weight: '650 g',
    details: 'Cotton and recycled polyester blend that resists pilling.',
  },
  {
    name: 'Leather Tote',
    category: 'Bags',
    price: 4999,
    compareAt: 5799,
    colors: [
      ['Tan', '#a8703f'],
      ['Black', '#1e1e20'],
    ],
    summary: 'A structured leather tote sized for a laptop and a lunch.',
    highlights: [
      'Full grain leather that gains character over time',
      'Inner zip pocket and a phone sleeve',
      'Shoulder straps with a 24 cm drop',
    ],
    dimensions: 'W 38 cm, H 30 cm, D 12 cm',
    weight: '820 g',
    details: 'Magnetic top closure and cotton lining. Hand stitched handles.',
  },
  {
    name: 'Weekender Duffel',
    category: 'Bags',
    price: 3799,
    colors: [
      ['Slate', '#4a5560'],
      ['Olive', '#5f6648'],
    ],
    summary: 'A roomy duffel for a weekend away.',
    highlights: [
      '40 litre main compartment with a wide opening',
      'Water resistant coated canvas',
      'Padded shoulder strap and two carry handles',
    ],
    dimensions: 'W 52 cm, H 28 cm, D 25 cm',
    weight: '960 g',
    details: 'Side shoe pocket and a zip pocket on each end. Fits under most airline seats.',
  },
  {
    name: 'Crossbody Sling',
    category: 'Bags',
    price: 1599,
    colors: [
      ['Black', '#202124'],
      ['Stone', '#cfc8ba'],
    ],
    summary: 'A small sling that carries the daily essentials.',
    highlights: [
      'Fits a phone, wallet, keys and earphones',
      'Adjustable strap that can be worn on either side',
      'Hidden back pocket for cards',
    ],
    dimensions: 'W 22 cm, H 14 cm, D 6 cm',
    weight: '210 g',
    details: 'Water repellent nylon with a smooth metal zip.',
  },
  {
    name: 'Laptop Sleeve',
    category: 'Bags',
    price: 1299,
    compareAt: 1599,
    colors: [
      ['Grey', '#7d8085'],
      ['Navy', '#26364f'],
    ],
    summary: 'A slim padded sleeve for a 14 inch laptop.',
    highlights: [
      'Soft felt lining that protects the screen',
      'Front pocket for a charger and a mouse',
      'Zip that opens flat for easy loading',
    ],
    dimensions: 'W 34 cm, H 25 cm, D 2 cm',
    weight: '240 g',
    details: 'Eight millimetre foam padding on all sides.',
  },
  {
    name: 'Waxed Messenger Bag',
    category: 'Bags',
    price: 3299,
    colors: [
      ['Brown', '#5a3d27'],
      ['Forest', '#34493a'],
    ],
    summary: 'A waxed canvas messenger that shrugs off the rain.',
    highlights: [
      'Waxed cotton canvas that sheds light rain',
      'Two buckled front pockets',
      'Padded strap with a non-slip pad',
    ],
    dimensions: 'W 40 cm, H 30 cm, D 11 cm',
    weight: '880 g',
    details:
      'The wax wears into a soft patina with use. Re-wax once a year to keep it water resistant.',
  },
  {
    name: 'Leather Sneakers',
    category: 'Footwear',
    price: 4499,
    compareAt: 5199,
    colors: [
      ['White', '#f1efea'],
      ['Black', '#1b1c1e'],
    ],
    summary: 'Clean leather sneakers that go with most outfits.',
    highlights: [
      'Smooth leather upper with a padded collar',
      'Cushioned insole for all-day comfort',
      'Stitched rubber cupsole that lasts',
    ],
    dimensions: 'Sole 29 cm, heel height 3 cm (UK 9)',
    weight: '780 g per pair',
    details: 'Leather lining and a flat cotton lace. True to size.',
  },
  {
    name: 'Canvas Slip-Ons',
    category: 'Footwear',
    price: 1499,
    colors: [
      ['Navy', '#27344d'],
      ['Natural', '#d9cfb8'],
      ['Black', '#1c1c1e'],
    ],
    summary: 'Easy canvas slip-ons for errands and travel.',
    highlights: [
      'Elastic side panels for a quick fit',
      'Light cushioned footbed',
      'Flexible rubber outsole',
    ],
    dimensions: 'Sole 28 cm, heel height 2 cm (UK 9)',
    weight: '420 g per pair',
    details: 'Breathable canvas upper that softens after a few wears.',
  },
  {
    name: 'Trail Boots',
    category: 'Footwear',
    price: 6499,
    compareAt: 7499,
    colors: [
      ['Brown', '#6a4a30'],
      ['Grey', '#6e7073'],
    ],
    summary: 'Waterproof boots with a grippy sole for rough paths.',
    highlights: [
      'Waterproof membrane that still breathes',
      'Deep lugs that grip wet rock and mud',
      'Padded ankle and a protective toe cap',
    ],
    dimensions: 'Sole 30 cm, shaft height 15 cm (UK 9)',
    weight: '1.1 kg per pair',
    details: 'Speed hooks and a gusseted tongue that keeps out debris.',
  },
  {
    name: 'Suede Loafers',
    category: 'Footwear',
    price: 3999,
    colors: [
      ['Taupe', '#9b8a74'],
      ['Chocolate', '#4a3629'],
    ],
    summary: 'Soft suede loafers for a smart but relaxed look.',
    highlights: [
      'Soft suede upper that moulds to the foot',
      'Leather lined with a cushioned insole',
      'Flexible stitched sole',
    ],
    dimensions: 'Sole 29 cm, heel height 2.5 cm (UK 9)',
    weight: '600 g per pair',
    details: 'Treat with a suede protector before the first wear.',
  },
  {
    name: 'Rubber Slides',
    category: 'Footwear',
    price: 799,
    colors: [
      ['Black', '#1d1d1f'],
      ['Sage', '#a3ad98'],
    ],
    summary: 'Light slides for the beach, the pool and the home.',
    highlights: [
      'Moulded foam that is light and quick drying',
      'Contoured footbed with arch support',
      'Textured sole that grips wet floors',
    ],
    dimensions: 'Sole 29 cm, height 2.5 cm (UK 9)',
    weight: '300 g per pair',
    details: 'One piece construction with no seams to rub.',
  },
  {
    name: 'Ceramic Mug',
    category: 'Drinkware',
    price: 599,
    colors: [
      ['Cream', '#eee7d8'],
      ['Moss', '#7f8a6a'],
    ],
    summary: 'A hand glazed mug that fits a generous coffee.',
    highlights: [
      '350 ml capacity with a comfortable handle',
      'Reactive glaze, so no two mugs are the same',
      'Dishwasher safe',
    ],
    dimensions: 'H 9 cm, diameter 8.5 cm, 350 ml',
    weight: '340 g',
    details: 'Stoneware fired at a high temperature for a hard wearing finish.',
  },
  {
    name: 'Glass Tumbler Set',
    category: 'Drinkware',
    price: 899,
    compareAt: 1099,
    colors: [['Clear', '#e8eef0']],
    summary: 'A set of four tumblers for water, juice and cocktails.',
    highlights: [
      'Set of four, 300 ml each',
      'Thick base that feels solid in the hand',
      'Stackable for easy storage',
    ],
    dimensions: 'H 10 cm, diameter 7.5 cm, 300 ml',
    weight: '1.2 kg for four',
    details: 'Lead free glass that stays clear after many washes.',
  },
  {
    name: 'Insulated Coffee Flask',
    category: 'Drinkware',
    price: 1699,
    colors: [
      ['Matte Black', '#222426'],
      ['Pine', '#2f4a40'],
      ['Cream', '#e6dfd0'],
    ],
    summary: 'A flask that keeps coffee hot through a long morning.',
    highlights: [
      'Keeps drinks hot for 12 hours',
      'One hand push button lid',
      'Fits most car cup holders',
    ],
    dimensions: 'H 24 cm, diameter 7.2 cm, 500 ml',
    weight: '340 g',
    details: 'Double wall stainless steel with a leak resistant seal.',
  },
  {
    name: 'Pour-Over Carafe',
    category: 'Drinkware',
    price: 1999,
    compareAt: 2399,
    colors: [['Clear', '#e4eaec']],
    summary: 'A glass carafe and cone for slow, careful coffee.',
    highlights: [
      '600 ml carafe with a heat resistant body',
      'Ceramic cone that fits standard paper filters',
      'Wood collar that stays cool to hold',
    ],
    dimensions: 'H 19 cm, diameter 11 cm, 600 ml',
    weight: '540 g',
    details: 'Includes a cone, a carafe and 20 paper filters.',
  },
  {
    name: 'Enamel Camp Mug',
    category: 'Drinkware',
    price: 449,
    colors: [
      ['White', '#f3f1ec'],
      ['Blue', '#3d5e86'],
      ['Red', '#b2412f'],
    ],
    summary: 'A tough enamel mug for the campsite and the kitchen.',
    highlights: [
      'Steel core with a baked enamel coat',
      'Rolled rim that is gentle on the lips',
      'Light enough to clip to a pack',
    ],
    dimensions: 'H 8 cm, diameter 8.5 cm, 300 ml',
    weight: '120 g',
    details: 'Safe on a camp stove or a gas hob. Avoid the microwave.',
  },
  {
    name: 'Linen Cushion Cover',
    category: 'Home',
    price: 699,
    colors: [
      ['Natural', '#d9d0bd'],
      ['Rust', '#9b5a3c'],
      ['Sage', '#9aa58b'],
    ],
    summary: 'A washed linen cover that adds texture to a sofa.',
    highlights: [
      'Washed linen that gets softer with use',
      'Hidden zip for a clean look',
      'Fits a 45 cm square cushion',
    ],
    dimensions: '45 x 45 cm',
    weight: '160 g',
    details: 'Sold as a cover only. The cushion insert is not included.',
  },
  {
    name: 'Wool Throw Blanket',
    category: 'Home',
    price: 2799,
    compareAt: 3299,
    colors: [
      ['Heather', '#a7a399'],
      ['Charcoal', '#45474b'],
    ],
    summary: 'A woven wool throw for chilly evenings.',
    highlights: [
      'Soft wool blend that stays warm',
      'Fringed ends for a classic finish',
      'Large enough for a sofa or a bed end',
    ],
    dimensions: '130 x 180 cm',
    weight: '900 g',
    details: 'Woven in a herringbone pattern with a brushed finish.',
  },
  {
    name: 'Ceramic Vase',
    category: 'Home',
    price: 1299,
    colors: [
      ['White', '#f0ede6'],
      ['Terracotta', '#b4694a'],
    ],
    summary: 'A hand finished vase for stems or dried grass.',
    highlights: [
      'Hand finished stoneware',
      'Waterproof glaze inside',
      'Works with a single stem or a loose bunch',
    ],
    dimensions: 'H 24 cm, diameter 12 cm',
    weight: '900 g',
    details: 'Each vase has small variations in the glaze, which is part of its charm.',
  },
  {
    name: 'Scented Candle',
    category: 'Home',
    price: 899,
    colors: [
      ['Amber', '#c58a45'],
      ['Smoke', '#7b7e82'],
    ],
    summary: 'A soy wax candle with a warm cedar and amber scent.',
    highlights: [
      'Burns for around 40 hours',
      'Soy wax with a cotton wick',
      'Reusable glass jar with a lid',
    ],
    dimensions: 'H 8 cm, diameter 8 cm, 220 g',
    weight: '480 g',
    details: 'Trim the wick to 5 mm before each burn and never leave it unattended.',
  },
  {
    name: 'Oak Wall Shelf',
    category: 'Home',
    price: 2299,
    compareAt: 2699,
    colors: [
      ['Natural Oak', '#b88f5b'],
      ['Smoked Oak', '#5b4631'],
    ],
    summary: 'A floating oak shelf for books, plants and small frames.',
    highlights: [
      'Solid oak with a smooth oiled finish',
      'Hidden brackets for a clean look',
      'Holds up to 15 kg on a solid wall',
    ],
    dimensions: 'W 60 cm, D 18 cm, H 4 cm',
    weight: '2.4 kg',
    details: 'Wall plugs and screws are included. Check the wall type before fitting.',
  },
];

const catalogueProducts = catalogue.map((row, index) => {
  const images = CATALOGUE_PHOTO_IDS.slice(index * 4, index * 4 + 4).map(
    (id) => `https://picsum.photos/id/${id}/1200/800`,
  );
  return {
    name: row.name,
    category: row.category,
    highlights: row.highlights,
    description: row.summary,
    priceCents: row.price * 100,
    compareAtPriceCents: row.compareAt ? row.compareAt * 100 : null,
    imageUrl: images[0],
    images,
    colors: row.colors.map(([name, hex]) => ({ name, hex })),
    sections: sections({
      design: row.summary,
      dimensions: row.dimensions,
      weight: row.weight,
      details: row.details,
      care: CARE[row.category] ?? CARE['Home'] ?? '',
    }),
  };
});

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
    // The shop no longer sells earbuds. Keep the product if an order already uses it.
    await prisma.product.deleteMany({
      where: { name: 'Wireless Earbuds', orderItems: { none: {} } },
    });

    // Match by name, so running the seed twice updates products and never duplicates them.
    for (const product of [...products, ...catalogueProducts]) {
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
