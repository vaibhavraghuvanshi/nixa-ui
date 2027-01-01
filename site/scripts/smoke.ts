/**
 * Checks a deployed website from the outside: every page answers, old links
 * still lead somewhere, and search engines see the right things.
 *
 *   npm run check:live
 *   npm run check:live -- https://some-preview.vercel.app
 */
const live = 'https://www.nixa-ui.com';
const origin = (process.argv[2] ?? live).replace(/\/$/, '');
const problems: string[] = [];

async function get(address: string): Promise<Response> {
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(origin + address, {
        redirect: 'manual',
        signal: AbortSignal.timeout(20_000),
      });
      if (response.status < 500 || attempt === 3) return response;
    } catch (error) {
      if (attempt === 3) throw error;
    }
    await new Promise((resolve) => setTimeout(resolve, 2000 * attempt));
  }
}

async function expectStatus(address: string, status: number) {
  const response = await get(address);
  if (response.status !== status) problems.push(`${address}: ${response.status}, not ${status}`);
  return response;
}

const sitemap = await (await expectStatus('/sitemap.xml', 200)).text();
const pages = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, loc]) => new URL(loc).pathname);
if (!pages.length) problems.push('/sitemap.xml: lists no pages');

const queue = [...pages];
await Promise.all(
  Array.from({ length: 8 }, async () => {
    for (let page = queue.shift(); page; page = queue.shift()) {
      const response = await expectStatus(page, 200);
      if (response.headers.get('x-robots-tag')?.includes('noindex')) {
        problems.push(`${page}: hidden from search engines`);
      }
      if (!(await response.text()).includes('<h1')) problems.push(`${page}: has no heading`);
    }
  }),
);

await expectStatus('/robots.txt', 200);
await expectStatus('/no-such-page/', 404);
for (const address of ['/storybook/', '/preview/']) {
  const response = await expectStatus(address, 200);
  if (!response.headers.get('x-robots-tag')?.includes('noindex')) {
    problems.push(`${address}: search engines may list it`);
  }
}

// Links from when the docs were Storybook
const old = await expectStatus('/docs/?path=/docs/components-buttons-button--docs', 308);
if (!old.headers.get('location')?.startsWith('/storybook/?path=')) {
  problems.push(`old docs links lead to ${old.headers.get('location')}`);
}

// Our other addresses lead to the same page on the main one
if (origin === live) {
  for (const other of ['https://nixa-ui.com', 'https://nixa-ui.vercel.app']) {
    const response = await fetch(`${other}/docs/theming/?from=old`, {
      redirect: 'manual',
      signal: AbortSignal.timeout(20_000),
    });
    const location = response.headers.get('location');
    if (response.status !== 308 || location !== `${live}/docs/theming/?from=old`) {
      problems.push(`${other}: ${response.status} to ${location}, not the same page on ${live}`);
    }
  }
}

if (problems.length) {
  console.error(`${origin} has ${problems.length} problems\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log(`${origin}: ${pages.length} pages answer, and the old links still work`);

// Makes this file a module, which `await` needs
export {};
