'use client';

import { useRouter } from 'next/navigation';
import { CommandPalette, type CommandItem } from '../../src';
import { components } from '../../src/docs/catalog';
import { guides, patterns } from '../lib/guides';
import { componentHref, guideHref, patternHref } from '../lib/site';

interface Page {
  label: string;
  group: string;
  description: string;
  href: string;
  words?: string[];
}

const pages: Page[] = [
  ...guides.map(({ title, slug, section, description }) => ({
    label: title,
    group: section,
    description,
    href: guideHref(slug),
  })),
  ...components.map(({ name, category, description, parts }) => ({
    label: name,
    group: category,
    description,
    href: componentHref(name),
    words: parts,
  })),
  ...patterns.map(({ title, slug, description }) => ({
    label: title,
    group: 'Patterns',
    description,
    href: patternHref(slug),
  })),
];

/** Loaded the first time someone searches, together with the index. */
export default function SearchPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const items = pages.map(({ label, group, description, href, words = [] }): CommandItem => ({
    id: href,
    label,
    group,
    description,
    keywords: [...words, ...description.toLowerCase().split(/\W+/)],
    onSelect: () => router.push(href),
  }));
  return (
    <CommandPalette
      items={items}
      open={open}
      onOpenChange={onOpenChange}
      hotkey={null}
      label="Search the docs"
      placeholder="Search components and guides"
    />
  );
}
