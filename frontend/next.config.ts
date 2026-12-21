import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Hides the round Next.js badge that dev mode draws over the page corner.
  devIndicators: false,
  // Tailwind CSS v4 is compiled through its Turbopack plugin.
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default nextConfig;
