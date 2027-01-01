/**
 * Installs the built package in a real Next.js app, as npm would, and opens
 * it in a browser: server components, both routers, next/link and the theme.
 *
 *   npm run build && npm run check:next
 */
import { execFileSync, spawn } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { chromium } from 'playwright';

const root = path.resolve(import.meta.dirname, '..');
// Windows may shorten this path, and two spellings of it would load React twice
const app = mkdtempSync(path.join(realpathSync.native(tmpdir()), 'nixa-next-'));
const problems = [];
const run = (command, cwd) =>
  execFileSync(command, { cwd, shell: true, stdio: ['ignore', 'pipe', 'inherit'] }).toString();

const freePort = () =>
  new Promise((resolve) => {
    const probe = createServer().listen(0, () => {
      const { port } = probe.address();
      probe.close(() => resolve(port));
    });
  });

let server;
let browser;
try {
  const { devDependencies } = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'));
  cpSync(path.join(root, 'next-app'), app, { recursive: true });
  const [{ filename }] = JSON.parse(
    run(`npm pack --json --ignore-scripts --pack-destination "${app}"`, root),
  );
  const pick = (...names) => Object.fromEntries(names.map((name) => [name, devDependencies[name]]));
  const manifest = JSON.parse(readFileSync(path.join(app, 'package.json'), 'utf8'));
  manifest.dependencies = {
    ...pick('next', 'react', 'react-dom', 'typescript', '@types/react', '@types/react-dom'),
    ...pick('@types/node'),
    'nixa-ui': `file:./${filename}`,
  };
  writeFileSync(path.join(app, 'package.json'), JSON.stringify(manifest, null, 2));
  console.log('Installing');
  run('npm install --no-audit --no-fund --ignore-scripts --prefer-offline', app);
  console.log('Building');
  run('npx next build', app);

  const port = await freePort();
  const origin = `http://localhost:${port}`;
  const next = path.join(app, 'node_modules/next/dist/bin/next');
  server = spawn(process.execPath, [next, 'start', '-p', String(port)], {
    cwd: app,
    stdio: 'ignore',
  });
  for (let attempt = 0; ; attempt++) {
    if (
      await fetch(origin).then(
        ({ ok }) => ok,
        () => false,
      )
    )
      break;
    if (attempt === 60) throw new Error('The app did not start');
    await new Promise((resolve) => setTimeout(resolve, 500));
  }

  // The text is in the HTML, before any JavaScript
  for (const [address, ...texts] of [
    ['/', 'Open the links page', 'breakfast', 'Typed after hydration', 'Mill Lane', 'At seven.'],
    ['/pages-router', 'Open the links page', 'three', 'The bakery'],
  ]) {
    const html = (await (await fetch(origin + address)).text()).replace(
      /<script.*?<\/script>/gs,
      '',
    );
    for (const text of texts) {
      if (!html.includes(text)) problems.push(`${address}: “${text}” is not in the HTML`);
    }
  }

  browser = await chromium.launch();
  for (const address of ['/', '/links', '/pages-router']) {
    for (const colorScheme of ['light', 'dark']) {
      for (const reducedMotion of ['no-preference', 'reduce']) {
        const where = `${address} (${colorScheme}, motion: ${reducedMotion})`;
        const page = await browser.newPage({ colorScheme, reducedMotion });
        page.on('pageerror', (error) => problems.push(`${where}: ${error.message}`));
        page.on('console', (message) => {
          if (['error', 'warning'].includes(message.type())) {
            problems.push(`${where}: ${message.text()}`);
          }
        });
        await page.goto(origin + address, { waitUntil: 'networkidle' });
        const theme = await page.evaluate(() => document.documentElement.dataset.theme ?? 'light');
        if (theme !== colorScheme) problems.push(`${where}: the theme is ${theme}`);
        if (address !== '/links') {
          // A full page load would forget this
          await page.evaluate(() => (window.stillHere = true));
          const link = page.getByRole('link', { name: 'Open the links page' });
          await link.click();
          await page.getByRole('heading', { name: 'Links' }).waitFor({ timeout: 10_000 });
          const kept = await page.evaluate(() => window.stillHere === true);
          // Going from one router to the other always reloads
          if (address === '/' && !kept) problems.push(`${where}: next/link reloaded the page`);
        }
        await page.close();
      }
    }
  }
} catch (error) {
  problems.push(String(error.stdout ?? '') + (error.stack ?? error));
} finally {
  await browser?.close();
  if (server) {
    const stopped = new Promise((resolve) => server.once('exit', resolve));
    server.kill();
    await stopped;
  }
  rmSync(app, { recursive: true, force: true, maxRetries: 5, retryDelay: 500 });
}

if (problems.length) {
  console.error(`Next.js check failed\n- ${[...new Set(problems)].join('\n- ')}`);
  process.exit(1);
}
console.log('Next.js check passed: both routers, both themes, no hydration errors');
