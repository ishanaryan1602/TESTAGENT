import { config } from './shared/config';
import { createPrisma } from './shared/prisma';

// A one-off script, so it talks to Prisma directly instead of going through the module repositories.
const products = [
  { name: 'Classic Tee', description: 'Soft cotton t-shirt in a relaxed fit.', priceCents: 129900 },
  { name: 'Canvas Backpack', description: 'Everyday backpack with a padded laptop sleeve.', priceCents: 249900 },
  { name: 'Running Shoes', description: 'Lightweight shoes with a cushioned sole.', priceCents: 399900 },
  { name: 'Steel Water Bottle', description: 'Insulated bottle that keeps drinks cold for 24 hours.', priceCents: 79900 },
  { name: 'Wireless Earbuds', description: 'Bluetooth earbuds with a charging case.', priceCents: 299900 },
  { name: 'Desk Lamp', description: 'Dimmable LED lamp with a flexible neck.', priceCents: 149900 },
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
    // Only fill an empty table, so running the seed twice does not duplicate products.
    if ((await prisma.product.count()) === 0) {
      await prisma.product.createMany({ data: products });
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
