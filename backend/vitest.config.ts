import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Tests never connect to a real database or sign real tokens, but config.ts still validates these.
    env: {
      NODE_ENV: 'test',
      CORS_ORIGIN: 'http://localhost:3000',
      DATABASE_URL: 'postgresql://test:test@localhost:5432/test',
      JWT_SECRET: 'test-secret-test-secret-test-secret-123',
    },
  },
});
