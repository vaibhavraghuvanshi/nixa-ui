import { readdirSync } from 'node:fs';
import { readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { defineConfig, type Options } from 'tsup';

/** Styles come in three files: the normal one, one in a cascade layer, and old token names. */
async function writeStylesheets() {
  const css = await readFile('dist/index.css', 'utf8');
  const body = css.replace(/\/\*# sourceMappingURL=.*?\*\/\s*$/, '');
  await writeFile('dist/styles.css', body);
  await writeFile('dist/styles.layer.css', `@layer nixa {\n${body}\n}\n`);

  const names = new Set(body.match(/--nixa-[\w-]+(?=\s*:)/g));
  const aliases = [...names]
    .map((name) => `  ${name.replace('--nixa-', '--mcl-')}: var(${name});`)
    .join('\n');
  await writeFile('dist/legacy.css', `:root,\n[data-theme] {\n${aliases}\n}\n`);

  // Everything is in styles.css, so drop the per-entry copies
  const extra = (await readdir('dist/components')).filter((file) => /\.css(\.map)?$/.test(file));
  await Promise.all([
    ...extra.map((file) => rm(`dist/components/${file}`)),
    rm('dist/index.css'),
    rm('dist/index.css.map', { force: true }),
  ]);
}

const shared: Options = {
  target: 'es2020',
  external: ['react', 'react-dom', 'react/jsx-runtime'],
  // Without this, CSS modules compile to empty objects and components lose their classes
  loader: { '.css': 'local-css' },
};

const client: Options = {
  ...shared,
  sourcemap: true,
  esbuildOptions(options) {
    options.banner = { js: '"use client";' };
  },
};

// tsup sets the deprecated `baseUrl` itself, which TypeScript 6 otherwise rejects
const compilerOptions = { ignoreDeprecations: '6.0' };

// `npm run build` empties dist first; these run side by side
export default defineConfig([
  {
    // One module per component, so bundlers can drop the ones an app doesn't import
    ...client,
    entry: {
      index: 'src/index.ts',
      ...Object.fromEntries(
        readdirSync('src/components').map((name) => [
          `components/${name}`,
          `src/components/${name}/index.ts`,
        ]),
      ),
    },
    format: ['esm'],
    splitting: true,
    onSuccess: writeStylesheets,
  },
  { ...client, entry: { index: 'src/index.ts' }, format: ['cjs'], outDir: 'dist/cjs' },
  {
    ...shared,
    entry: { index: 'src/index.ts' },
    format: ['esm', 'cjs'],
    dts: { only: true, compilerOptions },
  },
  {
    // No React and no "use client", so server components can run them
    ...shared,
    entry: { tokens: 'src/tokens/index.ts', server: 'src/server.ts' },
    format: ['esm', 'cjs'],
    dts: { compilerOptions },
  },
]);
