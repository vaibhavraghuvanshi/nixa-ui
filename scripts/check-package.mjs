/**
 * Checks dist the way an app would use it. Storybook and the tests run from
 * src, so they can't notice a build that drops styles or whole components.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';

const require = createRequire(import.meta.url);
const dist = new URL('../dist/', import.meta.url);
const read = (file) => readFileSync(new URL(file, dist), 'utf8');
const problems = [];
/** The files a built file imports, one level deep. */
const chunksOf = (code) =>
  [...code.matchAll(/["']\.\/(chunk-[\w-]+\.c?js)["']/g)].map(([, file]) => read(file)).join('');

const esm = await import(new URL('index.js', dist));
const cjs = require(fileURLToPath(new URL('cjs/index.cjs', dist)));
const missing = Object.keys(esm).filter((name) => !(name in cjs));
if (missing.length) problems.push(`Missing from the CommonJS build: ${missing.join(', ')}`);

const css = read('styles.css');
const classNames = (code) =>
  [...code.matchAll(/^var \w+_default\d* = \{([^}]*)\}/gm)].flatMap(([, body]) =>
    [...body.matchAll(/: "([\w-]+)"/g)].map(([, name]) => name),
  );
const builds = {
  ESM: readdirSync(dist)
    .filter((file) => file.endsWith('.js'))
    .map(read)
    .join('\n'),
  CommonJS: read('cjs/index.cjs'),
};
for (const [format, code] of Object.entries(builds)) {
  const names = classNames(code);
  if (names.length < 100) problems.push(`${format}: CSS modules compiled to nothing`);
  const unstyled = names.filter(
    (name) => !css.includes(`.${name}`) && !css.includes(`@keyframes ${name}`),
  );
  if (unstyled.length) problems.push(`${format}: not in styles.css: ${unstyled.join(', ')}`);
}

for (const lib of [esm, cjs]) {
  const html = renderToString(createElement(lib.Button, null, 'Save'));
  if (!/class="[^"]+"/.test(html)) problems.push(`Button has no classes: ${html}`);
}
if (!read('index.js').startsWith('"use client"')) problems.push('index.js lost "use client"');
for (const file of ['tokens.js', 'server.js', 'tokens.cjs', 'server.cjs']) {
  const code = read(file) + chunksOf(read(file));
  if (/use client|from ?["']react|require\(["']react/.test(code)) {
    problems.push(`${file} must work in a server component`);
  }
}
const serverOnly = await import(new URL('server.js', dist));
if (!serverOnly.getThemeScript().includes('data-theme')) problems.push('getThemeScript is broken');

// What every visitor downloads. Raise it on purpose, not by accident.
const cssLimit = 28;
const cssSize = gzipSync(css).length / 1024;
if (cssSize > cssLimit) {
  problems.push(`styles.css is ${cssSize.toFixed(1)} KB compressed, over the ${cssLimit} KB limit`);
}

if (problems.length) {
  console.error(`Package check failed\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log(
  `Package check passed: ${Object.keys(esm).length} exports, all classes styled, ${cssSize.toFixed(1)} KB of CSS`,
);
