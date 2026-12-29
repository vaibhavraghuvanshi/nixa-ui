import { readFileSync } from 'node:fs';
import path from 'node:path';
import type { DocEntry } from './types';

/* Paths start at the root of the repository, where the npm scripts run. */

/** What `scripts/generate.ts` wrote for a component or pattern. Runs at build time only. */
export function readDoc(name: string): DocEntry {
  const file = path.join(process.cwd(), 'site/.generated/docs', `${name}.json`);
  return JSON.parse(readFileSync(file, 'utf8')) as DocEntry;
}

export interface Heading {
  id: string;
  title: string;
}

export const headingId = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** The `##` headings of a guide, for its table of contents. */
export function readHeadings(guide: string): Heading[] {
  const source = readFileSync(path.join(process.cwd(), 'src/docs', guide), 'utf8');
  return [...source.matchAll(/^## (.+)$/gm)].map(([, title]) => ({
    id: headingId(title.trim()),
    title: title.trim(),
  }));
}
