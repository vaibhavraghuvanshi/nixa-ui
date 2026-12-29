import type { Metadata } from 'next';
import { siteName, siteUrl } from './site';

/** Title, description, canonical address and share card for a page. */
export function pageMetadata({
  title,
  heading,
  description,
  path,
  image,
}: {
  title: string;
  /** Title on the share card, when it should be shorter. */
  heading?: string;
  description: string;
  path: string;
  image: string;
}): Metadata {
  const card = { url: `/og/${image}.png`, width: 1200, height: 630, alt: heading ?? title };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName, title, description, url: path, images: [card] },
    twitter: { card: 'summary_large_image', title, description, images: [card.url] },
  };
}

/** Tells search engines where a page sits. */
export function breadcrumbs(trail: Array<[string, string]>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map(([name, path], index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: siteUrl + path,
    })),
  };
}
