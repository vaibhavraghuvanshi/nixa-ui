import path from 'node:path';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import react from '@vitejs/plugin-react';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig, type TestProjectInlineConfiguration } from 'vitest/config';

/** Every story, in Chromium: it renders, its play function passes, and axe finds nothing. */
const stories = (
  theme: 'light' | 'dark',
  exclude: string[] = [],
): TestProjectInlineConfiguration => ({
  extends: true,
  plugins: [
    storybookTest({
      configDir: path.join(import.meta.dirname, '.storybook'),
      tags: { exclude },
    }),
  ],
  test: {
    name: `storybook-${theme}`,
    env: { STORYBOOK_TEST_THEME: theme },
    browser: {
      enabled: true,
      headless: true,
      provider: playwright({}),
      instances: [{ browser: 'chromium' }],
    },
  },
});

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  test: {
    projects: [
      {
        // Logic and markup, in jsdom
        extends: true,
        test: {
          name: 'unit',
          globals: true,
          environment: 'jsdom',
          setupFiles: ['./vitest.setup.ts'],
          css: true,
          include: ['src/**/*.{test,spec}.{ts,tsx}'],
        },
      },
      stories('dark'),
      // Contrast differs between the themes, behaviour does not
      stories('light', ['behaviour']),
    ],
  },
});
