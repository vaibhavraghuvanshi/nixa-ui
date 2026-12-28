import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { getThemeScript } from '../src/hooks/useTheme';
import { THEME_STORAGE_KEY } from '../.storybook/themeSync';

/** The landing page. `npm run build:site` puts the Storybook docs beside it, at /docs. */
export default defineConfig({
  root: import.meta.dirname,
  publicDir: resolve(import.meta.dirname, '../.storybook/static'),
  plugins: [
    react(),
    {
      // Sets the saved theme before first paint. The docs read the same key.
      name: 'theme-script',
      transformIndexHtml: (html) =>
        html.replace(
          '<!-- theme-script -->',
          `<script>${getThemeScript({ storageKey: THEME_STORAGE_KEY })}</script>`,
        ),
    },
  ],
  build: { outDir: resolve(import.meta.dirname, '../site-dist'), emptyOutDir: true },
});
