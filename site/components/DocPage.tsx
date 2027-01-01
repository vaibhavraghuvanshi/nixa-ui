import Link from 'next/link';
import type { ReactNode } from 'react';
import { NewBadge } from '../../src/docs/blocks/NewBadge';
import type { Heading } from '../lib/docs';
import { breadcrumbs } from '../lib/metadata';
import { navigation } from '../lib/navigation';
import { JsonLd } from './InlineScript';

const order = navigation.flatMap(({ items }) => items);

export function DocPage({
  title,
  href,
  headings = [],
  wide = false,
  children,
}: {
  title: string;
  href: string;
  headings?: Heading[];
  wide?: boolean;
  children: ReactNode;
}) {
  const position = order.findIndex((page) => page.href === href);
  const previous = position > 0 ? order[position - 1] : undefined;
  const next = position >= 0 ? order[position + 1] : undefined;
  const trail: Array<[string, string]> = [
    ['Home', '/'],
    ['Docs', '/docs/'],
  ];
  if (href.startsWith('/docs/components/')) trail.push(['Components', '/docs/components/']);
  if (!trail.some(([, path]) => path === href)) trail.push([title, href]);

  return (
    <main id="content" className={wide ? 'doc doc-wide' : 'doc'}>
      <JsonLd data={breadcrumbs(trail)} />
      <article className="prose">
        {children}
        {(previous || next) && (
          <nav className="pager" aria-label="Previous and next page">
            <span>
              {previous && (
                <Link href={previous.href} rel="prev">
                  {previous.title}
                </Link>
              )}
            </span>
            {next && (
              <Link href={next.href} rel="next">
                {next.title}
              </Link>
            )}
          </nav>
        )}
      </article>
      {headings.length > 1 && (
        <nav className="toc" aria-labelledby="toc-title">
          <h2 id="toc-title">On this page</h2>
          <ul>
            {headings.map(({ id, title: text }) => (
              <li key={id}>
                <a href={`#${id}`}>{text}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </main>
  );
}

export function SectionHeading({ id, children }: { id: string; children: string }) {
  return (
    <h2 id={id}>
      <a href={`#${id}`}>{children}</a>
    </h2>
  );
}

export function LinkCards({
  items,
}: {
  items: Array<{ title: string; description?: string; href: string; isNew?: boolean }>;
}) {
  return (
    <ul className="cards">
      {items.map(({ title, description, href, isNew }) => (
        <li key={href}>
          <Link href={href} prefetch={false}>
            <strong>
              {title} {isNew && <NewBadge />}
            </strong>
            {description && <span>{description}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}
