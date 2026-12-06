import type { NextConfig } from 'next';

const NODE_ENV = process.env.NODE_ENV ?? 'development';

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
      },
    },
  },

  output: 'export',
  trailingSlash: true,
  transpilePackages: ['@awesome-neuroscience/data'],
  // GitHub Pages project site lives under /awesome-neuroscience/
  basePath: NODE_ENV === 'production' ? '/awesome-neuroscience' : '',
  assetPrefix: NODE_ENV === 'production' ? '/awesome-neuroscience' : '',
  images: { unoptimized: true },
};

export default nextConfig;
