import path from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      // server-only throws outside the Next.js server, so tests use an empty stand-in.
      'server-only': path.resolve(__dirname, 'src/test/server-only.ts'),
    },
  },
  test: { env: { API_URL: 'http://api.test' } },
});
