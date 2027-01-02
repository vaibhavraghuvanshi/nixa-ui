import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import * as library from '../index';
import { accessibility } from './accessibility';
import { catalog, components } from './catalog';

const documented = new Set(components.flatMap(({ name, parts = [] }) => [name, ...parts]));

describe('catalog', () => {
  it('covers every exported component', () => {
    const exported = Object.keys(library).filter((name) => /^[A-Z][a-z]|^OTP/.test(name));
    expect(exported.filter((name) => !documented.has(name))).toEqual([]);
  });

  it('only names components that exist', () => {
    expect([...documented].filter((name) => !(name in library))).toEqual([]);
    const names = new Set(components.map(({ name }) => name));
    expect(components.flatMap(({ related = [] }) => related).filter((n) => !names.has(n))).toEqual(
      [],
    );
  });

  it('says what every component does for accessibility', () => {
    const missing = components.filter(({ accessibility: notes }) => notes.length === 0);
    expect(missing.map(({ name }) => name)).toEqual([]);
    const names = new Set(components.map(({ name }) => name));
    expect(Object.keys(accessibility).filter((name) => !names.has(name))).toEqual([]);
  });

  it('matches the component table in the README', () => {
    const readme = readFileSync('README.md', 'utf8');
    const table = [...readme.matchAll(/^\| (\w+) +\| (`.+`) +\|$/gm)].map(([, category, names]) => [
      category,
      names.replace(/`/g, '').split(', '),
    ]);
    const expected = catalog.map((category) => [
      category.name,
      category.components.map(({ name }) => name),
    ]);
    expect(table).toEqual(expected);
    expect(readme).toContain(`**${components.length} components**`);
  });

  it('matches the order of the Storybook sidebar', () => {
    const config = readFileSync('.storybook/main.ts', 'utf8');
    const order = [...config.slice(config.indexOf("'Components',")).matchAll(/'(\w+)'/g)]
      .map(([, name]) => name)
      .slice(1);
    const expected = catalog.flatMap(({ name, components: entries }) => [
      name,
      ...entries.map((entry) => entry.name),
    ]);
    expect(order.slice(0, expected.length)).toEqual(expected);
  });

  it('has stories for every component, under its category', async () => {
    const stories = import.meta.glob<string>('../components/*/*.stories.tsx', {
      query: '?raw',
      import: 'default',
      eager: true,
    });
    const titles = Object.values(stories).map((source) => /^ {2}title: '(.+)'/m.exec(source)?.[1]);
    const expected = catalog.flatMap((category) =>
      category.components.map(({ name }) => `Components/${category.name}/${name}`),
    );
    expect(titles.sort()).toEqual(expected.sort());
    expect(readdirSync('src/components').length).toBe(expected.length);
  });
});
