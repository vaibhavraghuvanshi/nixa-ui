/**
 * Visits every page of the built site in Chromium and reports what a visitor
 * would trip over: script errors, missing files, accessibility problems,
 * sideways scrolling, broken links and missing metadata.
 *
 *   npm run build:site && npm run check:site
 */
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import path from 'node:path';
import { chromium, type Page } from 'playwright';

const out = path.resolve(import.meta.dirname, '../out');
const axe = readFileSync(
  path.resolve(import.meta.dirname, '../../node_modules/axe-core/axe.min.js'),
  'utf8',
);
const problems: string[] = [];

const types: Record<string, string> = {
  '.css': 'text/css',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
};

/** The file behind an address, the way static hosts look it up. */
function fileFor(address: string): string | undefined {
  const file = path.join(out, decodeURIComponent(address));
  if (!file.startsWith(out)) return undefined;
  const candidate =
    existsSync(file) && statSync(file).isDirectory() ? path.join(file, 'index.html') : file;
  return existsSync(candidate) ? candidate : undefined;
}

const server = createServer((request, response) => {
  const url = new URL(request.url ?? '/', 'http://localhost');
  // Next.js fetching ahead for links in view. The links themselves are checked below,
  // and a build made on Windows names these files differently.
  if (url.searchParams.has('_rsc')) {
    response.writeHead(204).end();
    return;
  }
  const file = fileFor(url.pathname);
  if (!file) {
    response.writeHead(404).end();
    return;
  }
  response.writeHead(200, {
    'content-type': types[path.extname(file)] ?? 'application/octet-stream',
  });
  createReadStream(file).pipe(response);
});
await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;

const sitemap = readFileSync(path.join(out, 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, loc]) => new URL(loc));
const pages = urls.map(({ pathname }) => pathname);

// ── Metadata and links, from the HTML alone, as a crawler without JavaScript sees them ──
const seen = { title: new Map<string, string>(), description: new Map<string, string>() };
for (const url of urls) {
  const file = fileFor(url.pathname);
  if (!file) {
    problems.push(`${url.pathname}: in the sitemap but not built`);
    continue;
  }
  const html = readFileSync(file, 'utf8');
  const report = (message: string) => problems.push(`${url.pathname}: ${message}`);
  const found = {
    title: /<title>(.*?)<\/title>/.exec(html)?.[1],
    description: /<meta name="description" content="(.*?)"/.exec(html)?.[1],
  };
  for (const key of ['title', 'description'] as const) {
    const value = found[key];
    if (!value) report(`no ${key}`);
    else if (seen[key].has(value)) report(`same ${key} as ${seen[key].get(value)}`);
    else seen[key].set(value, url.pathname);
  }
  if (/<link rel="canonical" href="(.*?)"/.exec(html)?.[1] !== url.href) report('wrong canonical');
  const image = /<meta property="og:image" content="(.*?)"/.exec(html)?.[1];
  if (!image || !fileFor(new URL(image).pathname)) report('share image missing');
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)) {
    JSON.parse(json);
  }

  const ids = new Set([...html.matchAll(/ id="([^"]+)"/g)].map(([, id]) => id));
  // Examples bring headings of their own, without an id, and links that go nowhere on purpose
  const chrome = html.replace(/<div role="tabpanel"[\s\S]*?(?=<h[23] id=|<\/article>)/g, '');
  if ((chrome.match(/<h1[\s>]/g) ?? []).length !== 1) report('needs exactly one h1');
  for (const [, href] of chrome.matchAll(/<a [^>]*?href="([^"]+)"/g)) {
    if (href.startsWith('#') && !ids.has(href.slice(1))) report(`no heading for ${href}`);
    if (!href.startsWith('/') || href.startsWith('/storybook/')) continue;
    const [address, hash] = href.split('#');
    const target = fileFor(address.split('?')[0]);
    if (!target) report(`broken link to ${href}`);
    else if (hash && !readFileSync(target, 'utf8').includes(`id="${hash}"`)) {
      report(`broken anchor ${href}`);
    }
  }
}

// ── In the browser ─────────────────────────────────────────────────────────
interface Violation {
  id: string;
  nodes: Array<{ target: string[] }>;
}

async function visit(page: Page, address: string, label: string) {
  const errors: string[] = [];
  const onConsole = (message: { type(): string; text(): string }) =>
    message.type() === 'error' && errors.push(message.text());
  const onResponse = (response: { status(): number; url(): string }) =>
    response.status() >= 400 && errors.push(`${response.status()} ${response.url()}`);
  const onError = (error: Error) => errors.push(error.message);
  page.on('console', onConsole).on('response', onResponse).on('pageerror', onError);

  await page.goto(origin + address, { waitUntil: 'load' });
  // Previews load on their own after the page does
  await page.waitForLoadState('networkidle');
  const wide = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  if (wide > 1) errors.push(`scrolls sideways by ${wide}px`);

  await page.evaluate(axe);
  const violations = await page.evaluate(async (): Promise<Violation[]> => {
    const { axe: runner } = window as unknown as {
      axe: { run(context: Document, options: object): Promise<{ violations: Violation[] }> };
    };
    const result = await runner.run(document, {
      iframes: false,
      resultTypes: ['violations'],
      runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'],
    });
    return result.violations;
  });
  for (const { id, nodes } of violations) {
    // Explained in TreeView.stories.tsx
    if (id === 'label-content-name-mismatch' && address.includes('/tree-view/')) continue;
    const targets = nodes.slice(0, 3).map(({ target }) => target.join(' '));
    errors.push(`axe ${id} (${nodes.length}): ${targets.join(' | ')}`);
  }
  page.off('console', onConsole).off('response', onResponse).off('pageerror', onError);
  problems.push(...errors.map((error) => `${address} [${label}]: ${error}`));
}

const browser = await chromium.launch();
const setups = [
  { label: 'desktop light', viewport: { width: 1360, height: 900 }, colorScheme: 'light' },
  { label: 'phone dark', viewport: { width: 375, height: 812 }, colorScheme: 'dark' },
] as const;
const jobs = setups.flatMap((setup) => pages.map((address) => ({ address, setup })));
const total = jobs.length;
await Promise.all(
  setups.flatMap((setup) =>
    Array.from({ length: 5 }, async () => {
      const context = await browser.newContext({
        viewport: setup.viewport,
        colorScheme: setup.colorScheme,
        reducedMotion: 'reduce',
      });
      const page = await context.newPage();
      for (;;) {
        const index = jobs.findIndex((job) => job.setup === setup);
        if (index < 0) break;
        const [{ address }] = jobs.splice(index, 1);
        await visit(page, address, setup.label);
      }
      await context.close();
    }),
  ),
);
await browser.close();
server.close();

if (problems.length) {
  console.error(`Found ${problems.length} problems\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log(`Checked ${pages.length} pages in ${total} visits: nothing wrong`);
