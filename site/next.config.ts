import path from 'node:path';
import createMDX from '@next/mdx';
import type { NextConfig } from 'next';

const config: NextConfig = {
  // Plain files, so the site needs no server and can be hosted anywhere
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    // The site reads components, stories and guides from ../src
    root: path.resolve(import.meta.dirname, '..'),
    resolveAlias: {
      // The guides carry a Storybook title, which means nothing here
      '@storybook/addon-docs/blocks': './lib/storybook-blocks.ts',
    },
    rules: {
      // Vite's `?raw`, for the pages that list the tokens
      '*.css': { condition: { query: '?raw' }, type: 'raw' },
    },
  },
};

export default createMDX({ options: { remarkPlugins: ['remark-gfm'] } })(config);
