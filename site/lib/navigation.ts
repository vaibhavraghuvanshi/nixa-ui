import { catalog } from '../../src/docs/catalog';
import { guides, patterns } from './guides';
import { componentHref, guideHref, patternHref } from './site';

export interface NavSection {
  title: string;
  items: Array<{ title: string; href: string; isNew?: boolean }>;
}

const guideSection = (title: string): NavSection => ({
  title,
  items: guides
    .filter(({ section }) => section === title)
    .map((guide) => ({ title: guide.title, href: guideHref(guide.slug) })),
});

/** The docs sidebar, in the same order as Storybook's. */
export const navigation: NavSection[] = [
  guideSection('Overview'),
  guideSection('Foundations'),
  guideSection('Guides'),
  {
    title: 'Patterns',
    items: patterns.map(({ title, slug }) => ({ title, href: patternHref(slug) })),
  },
  ...catalog.map(({ name, components }) => ({
    title: name,
    items: components.map(({ name: title, isNew }) => ({
      title,
      href: componentHref(title),
      isNew,
    })),
  })),
];
