import { slugOf } from './slug';

export const siteUrl = 'https://nixa-ui.vercel.app';
export const siteName = 'Nixa UI';
export const npmUrl = 'https://www.npmjs.com/package/nixa-ui';
/** Shared with Storybook, so a theme chosen in one place holds in the other. */
export { THEME_STORAGE_KEY } from '../../.storybook/themeSync';

export const componentHref = (name: string) => `/docs/components/${slugOf(name)}/`;
export const guideHref = (slug: string) => `/docs/${slug}/`;
export const patternHref = (slug: string) => `/docs/patterns/${slug}/`;
export const storybookHref = (storyId?: string) =>
  storyId ? `/storybook/?path=/story/${storyId}` : '/storybook/';
