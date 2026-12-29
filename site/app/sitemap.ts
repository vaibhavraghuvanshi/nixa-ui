import type { MetadataRoute } from 'next';
import { navigation } from '../lib/navigation';
import { siteUrl } from '../lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = navigation.flatMap(({ items }) => items.map(({ href }) => href));
  return ['/', '/docs/', '/docs/components/', ...pages].map((path) => ({ url: siteUrl + path }));
}
