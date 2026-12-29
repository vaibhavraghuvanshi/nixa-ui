import Link from 'next/link';
import { catalog, components } from '../../../src/docs/catalog';
import { DocPage, LinkCards, SectionHeading } from '../../components/DocPage';
import { guides, patterns } from '../../lib/guides';
import { pageMetadata } from '../../lib/metadata';
import { guideHref, patternHref } from '../../lib/site';

export const metadata = pageMetadata({
  title: 'Documentation',
  description:
    'Guides, live examples and props for every Nixa UI component. Install the package, set your brand colours and start building.',
  path: '/docs/',
  image: 'docs',
});

export default function DocsHome() {
  const guideCards = (section: string) =>
    guides
      .filter((guide) => guide.section === section)
      .map(({ title, description, slug }) => ({ title, description, href: guideHref(slug) }));

  return (
    <DocPage title="Documentation" href="/docs/" wide>
      <h1>Documentation</h1>
      <p className="lead">
        {components.length} accessible React components in TypeScript, with no runtime dependencies.
        Start with the <Link href={guideHref('getting-started')}>installation guide</Link>, or go
        straight to a component.
      </p>
      <SectionHeading id="components">Components</SectionHeading>
      <LinkCards
        items={catalog.map(({ name, description }) => ({
          title: name,
          description,
          href: `/docs/components/#${name.toLowerCase()}`,
        }))}
      />
      <SectionHeading id="start">Start here</SectionHeading>
      <LinkCards items={guideCards('Overview')} />
      <SectionHeading id="foundations">Foundations</SectionHeading>
      <LinkCards items={guideCards('Foundations')} />
      <SectionHeading id="guides">Guides</SectionHeading>
      <LinkCards items={guideCards('Guides')} />
      <SectionHeading id="patterns">Patterns</SectionHeading>
      <LinkCards
        items={patterns.map(({ title, description, slug }) => ({
          title,
          description,
          href: patternHref(slug),
        }))}
      />
    </DocPage>
  );
}
