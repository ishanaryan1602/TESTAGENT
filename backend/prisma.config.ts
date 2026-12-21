import 'dotenv/config';
import { defineConfig, env } from 'prisma/config';

// The Prisma CLI reads this file, not the app, so it is the one place outside shared/config.ts that reads DATABASE_URL.
export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations', seed: 'tsx src/seed.ts' },
  datasource: { url: env('DATABASE_URL') },
});
