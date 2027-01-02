'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useDeferredValue, useState } from 'react';
import {
  Badge,
  Button,
  CodeBlock,
  CommandPalette,
  CopyButton,
  DatePicker,
  KanbanBoard,
  Kbd,
  SearchInput,
  SegmentedControl,
  ToastProvider,
  useTheme,
  type CommandItem,
  type KanbanColumn,
} from '../../src';
import { MoonIcon, SearchIcon, SunIcon } from '../../src/internal/icons';
import { NewBadge } from '../../src/docs/blocks/NewBadge';
import { catalog, components } from '../../src/docs/catalog';
import { brands, themeCss, type Corners } from '../lib/themes';
import { componentHref, guideHref, npmUrl, storybookHref } from '../lib/site';
import { useIsMac } from './Search';
import { OrderDesk } from './OrderDesk';
import styles from './Landing.module.css';

const install = 'npm install nixa-ui';
const docsHome = '/docs/';
const gettingStarted = guideHref('getting-started');

/** Gzipped sizes from the built package, in KB. */
const sizes = [
  { name: 'Button', size: 1.3 },
  { name: 'Select', size: 2.6 },
  { name: 'DataTable', size: 4.8 },
  { name: `All ${components.length} components`, size: 51 },
];
const largest = Math.max(...sizes.map(({ size }) => size));

const usage = `import { Button, Input, Stack, ThemeProvider } from 'nixa-ui';
import 'nixa-ui/styles.css';

export function App() {
  return (
    <ThemeProvider>
      <Stack gap={4}>
        <Input label="Email" type="email" />
        <Button variant="primary">Create account</Button>
      </Stack>
    </ThemeProvider>
  );
}`;

const firstColumns: KanbanColumn[] = [
  {
    id: 'todo',
    title: 'To bake',
    cards: [
      { id: 'a', title: 'Plum tarts', footer: <Badge variant="warning">Due today</Badge> },
      { id: 'b', title: 'Seeded rolls', description: '40 for Saturday' },
    ],
  },
  { id: 'doing', title: 'In the oven', cards: [{ id: 'c', title: 'Rye loaves' }] },
  {
    id: 'done',
    title: 'Ready',
    cards: [
      { id: 'd', title: 'Almond croissants', footer: <Badge variant="success">Boxed</Badge> },
    ],
  },
];

function Board() {
  const [columns, setColumns] = useState(firstColumns);
  const move = (cardId: string, from: string, to: string) =>
    setColumns((current) => {
      const card = current.find(({ id }) => id === from)?.cards.find(({ id }) => id === cardId);
      if (!card || from === to) return current;
      return current.map((column) => {
        if (column.id === from)
          return { ...column, cards: column.cards.filter(({ id }) => id !== cardId) };
        return column.id === to ? { ...column, cards: [...column.cards, card] } : column;
      });
    });
  return <KanbanBoard aria-label="Baking plan" columns={columns} onCardMove={move} />;
}

function Search() {
  const router = useRouter();
  const isMac = useIsMac();
  const [open, setOpen] = useState(false);
  const items: CommandItem[] = components.map(({ name, category, description }) => ({
    id: name,
    label: name,
    group: category,
    keywords: description.toLowerCase().split(/\W+/),
    onSelect: () => router.push(componentHref(name)),
  }));
  return (
    <>
      <Button variant="outline" leftIcon={<SearchIcon />} onClick={() => setOpen(true)}>
        Search components <Kbd size="sm">{isMac ? '⌘' : 'Ctrl'} K</Kbd>
      </Button>
      <CommandPalette
        items={items}
        open={open}
        onOpenChange={setOpen}
        label="Search components"
        placeholder="Search components"
      />
    </>
  );
}

function ComponentIndex() {
  const [query, setQuery] = useState('');
  const term = useDeferredValue(query).trim().toLowerCase();
  const groups = catalog
    .map((category) => ({
      ...category,
      components: category.components.filter(
        ({ name, description }) =>
          name.toLowerCase().includes(term) || description.toLowerCase().includes(term),
      ),
    }))
    .filter((category) => category.components.length > 0);
  const count = groups.reduce((sum, category) => sum + category.components.length, 0);

  return (
    <section id="components" className={styles.section}>
      <div className={styles.indexHeader}>
        <h2 className={styles.heading}>All {components.length} of them</h2>
        <div className={styles.filter}>
          <SearchInput
            aria-label="Filter components"
            placeholder="Try “date” or “menu”"
            fullWidth
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onClear={() => setQuery('')}
          />
          <p className={styles.count} role="status">
            {term ? `${count} ${count === 1 ? 'match' : 'matches'}` : ''}
          </p>
        </div>
      </div>
      {groups.map((category) => (
        <div key={category.name} className={styles.group}>
          <h3 className={styles.groupName}>{category.name}</h3>
          <ul className={styles.names}>
            {category.components.map(({ name, description, isNew }) => (
              <li key={name}>
                <Link
                  className={styles.name}
                  href={componentHref(name)}
                  title={description}
                  prefetch={false}
                >
                  {name}
                </Link>{' '}
                {isNew && <NewBadge />}
              </li>
            ))}
          </ul>
        </div>
      ))}
      {count === 0 && (
        <p className={styles.none}>
          Nothing matches “{query}”. <Button onClick={() => setQuery('')}>Show all</Button>
        </p>
      )}
    </section>
  );
}

export function Landing({ version }: { version: string }) {
  const { theme, setTheme } = useTheme();
  const [brand, setBrand] = useState(brands[0]);
  const [corners, setCorners] = useState<Corners>('default');
  const css = themeCss(brand, corners);

  return (
    <>
      <style>{`${css}\n:root { --site-field: ${brand.light[0]}; }`}</style>
      <a className={styles.skip} href="#main">
        Skip to content
      </a>

      <header className={styles.field}>
        <div className={styles.nav}>
          <a className={styles.brand} href="/" aria-label="Nixa UI home">
            <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
              <path
                d="M8 25V7l16 18V7"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Nixa UI
          </a>
          <nav aria-label="Main" className={styles.navLinks}>
            <a href="#components">Components</a>
            <Link href={docsHome}>Docs</Link>
            <a href={npmUrl}>npm</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <div className={`${styles.field} ${styles.heroField}`}>
          <div className={styles.hero}>
            <h1 className={styles.title}>React components that wear your brand</h1>
            <div className={styles.pitch}>
              <p className={styles.lead}>
                {components.length} accessible components in TypeScript. Pick a colour, watch this
                whole page change, then copy the CSS.
              </p>
              <div className={styles.install}>
                <code>{install}</code>
                <CopyButton className={styles.copy} value={install} label="Copy install command" />
              </div>
              <Link className={styles.start} href={gettingStarted}>
                Get started
              </Link>
            </div>
          </div>
        </div>

        <div className={styles.main}>
          <section aria-label="Try your brand" className={styles.studio}>
            <div className={styles.controls}>
              <fieldset className={styles.swatches}>
                <legend className={styles.controlLabel}>Brand colour</legend>
                {brands.map((option) => (
                  <label
                    key={option.name}
                    className={styles.swatch}
                    style={{ '--swatch': option.light[0] } as React.CSSProperties}
                  >
                    <input
                      type="radio"
                      name="brand"
                      checked={option === brand}
                      onChange={() => setBrand(option)}
                    />
                    <span className={styles.dot} />
                    <span className={styles.swatchName}>{option.name}</span>
                  </label>
                ))}
              </fieldset>
              <div className={styles.control}>
                <span className={styles.controlLabel} aria-hidden="true">
                  Corners
                </span>
                <SegmentedControl
                  aria-label="Corners"
                  size="sm"
                  options={[
                    { value: 'sharp', label: 'Sharp' },
                    { value: 'default', label: 'Default' },
                    { value: 'round', label: 'Round' },
                  ]}
                  value={corners}
                  onChange={(value) => setCorners(value as Corners)}
                />
              </div>
              <div className={styles.control}>
                <span className={styles.controlLabel} aria-hidden="true">
                  Theme
                </span>
                <SegmentedControl
                  aria-label="Theme"
                  size="sm"
                  options={[
                    { value: 'light', label: 'Light', icon: <SunIcon /> },
                    { value: 'dark', label: 'Dark', icon: <MoonIcon /> },
                  ]}
                  value={theme}
                  onChange={(value) => setTheme(value as 'light' | 'dark')}
                />
              </div>
            </div>
            <ToastProvider>
              <OrderDesk />
            </ToastProvider>
          </section>

          <section className={`${styles.section} ${styles.split}`}>
            <div>
              <h2 className={styles.heading}>That’s all the CSS it took</h2>
              <p className={styles.text}>
                Every colour, corner and shadow is a CSS variable. Put these in your own stylesheet
                and all {components.length} components follow, in light and dark.
              </p>
              <Link className={styles.link} href={guideHref('theming')}>
                Read the theming guide
              </Link>
            </div>
            <CodeBlock
              language="css"
              title={`${brand.name.toLowerCase()}.css`}
              code={css}
              maxHeight="24rem"
            />
          </section>

          <section className={styles.section}>
            <h2 className={styles.heading}>The hard parts already work</h2>
            <p className={styles.text}>
              Focus, keyboard control and screen reader announcements are built in. Put the mouse
              down and try them.
            </p>
            <div className={styles.specimens}>
              <div className={styles.board}>
                <h3 className={styles.specimenTitle}>Move a card without dragging</h3>
                <p className={styles.keys}>
                  Tab to a card, press <Kbd size="sm">Space</Kbd>, then use <Kbd size="sm">←</Kbd>{' '}
                  <Kbd size="sm">→</Kbd>
                </p>
                <Board />
              </div>
              <div>
                <h3 className={styles.specimenTitle}>Find anything</h3>
                <p className={styles.keys}>Type a few letters, then press Enter</p>
                <Search />
              </div>
              <div>
                <h3 className={styles.specimenTitle}>Pick a date</h3>
                <p className={styles.keys}>Arrow keys move by day, Page Up and Down by month</p>
                <DatePicker aria-label="Delivery date" placeholder="Delivery date" />
              </div>
            </div>
          </section>

          <ComponentIndex />

          <section className={`${styles.section} ${styles.split}`}>
            <div>
              <h2 className={styles.heading}>Ship only what you import</h2>
              <p className={styles.text}>
                There are no runtime dependencies. JavaScript is shown gzipped; the stylesheet adds
                about 22 KB for everything. Works with React 18 and 19, and server rendering.
              </p>
            </div>
            <dl className={styles.sizes}>
              {sizes.map(({ name, size }) => (
                <div key={name} className={styles.size}>
                  <dt>{name}</dt>
                  <dd>{size} KB</dd>
                  <span
                    className={styles.bar}
                    style={{ inlineSize: `${(size / largest) * 100}%` }}
                    aria-hidden="true"
                  />
                </div>
              ))}
            </dl>
          </section>

          <section className={`${styles.section} ${styles.split}`}>
            <div>
              <h2 className={styles.heading}>Start in a minute</h2>
              <p className={styles.text}>
                Install the package, import the stylesheet once, and use a component. There is
                nothing to configure.
              </p>
              <div className={styles.actions}>
                <Button asChild size="lg" variant="primary">
                  <Link href={gettingStarted}>Get started</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href={docsHome}>Browse the docs</Link>
                </Button>
              </div>
            </div>
            <div className={styles.code}>
              <CodeBlock language="bash" code={install} />
              <CodeBlock title="App.tsx" code={usage} />
            </div>
          </section>
        </div>
      </main>

      <footer className={styles.footer}>
        <span>Nixa UI {version}, MIT licensed</span>
        <nav aria-label="Footer">
          <Link href={docsHome}>Docs</Link>
          <Link href={guideHref('accessibility')}>Accessibility</Link>
          <a href={storybookHref()}>Storybook</a>
          <a href={npmUrl}>npm</a>
        </nav>
      </footer>
    </>
  );
}
