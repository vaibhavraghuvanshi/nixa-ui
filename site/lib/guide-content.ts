import type { ComponentType } from 'react';

/** Written out in full, because the bundler has to see every path. */
export const guideContent: Record<string, () => Promise<{ default: ComponentType }>> = {
  'getting-started': () => import('../../src/docs/overview/GettingStarted.mdx'),
  migrating: () => import('../../src/docs/overview/Migrating.mdx'),
  contributing: () => import('../../src/docs/overview/Contributing.mdx'),
  theming: () => import('../../src/docs/foundations/Theming.mdx'),
  colors: () => import('../../src/docs/foundations/Colors.mdx'),
  typography: () => import('../../src/docs/foundations/Typography.mdx'),
  layout: () => import('../../src/docs/foundations/Layout.mdx'),
  motion: () => import('../../src/docs/foundations/Motion.mdx'),
  'css-variables': () => import('../../src/docs/foundations/CSSVariables.mdx'),
  accessibility: () => import('../../src/docs/foundations/Accessibility.mdx'),
  forms: () => import('../../src/docs/guides/Forms.mdx'),
  hooks: () => import('../../src/docs/guides/Hooks.mdx'),
  helpers: () => import('../../src/docs/guides/Helpers.mdx'),
  'tailwind-css': () => import('../../src/docs/guides/Tailwind.mdx'),
};
