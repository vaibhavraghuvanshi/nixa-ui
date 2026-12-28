# 11. Storybook Theme Customization

## 11.1 What's implemented as real code

- [`.storybook/theme.ts`](../../.storybook/theme.ts) — light + dark manager themes built with `@storybook/theming/create`, values pulled 1:1 from `src/tokens/tokens.css` so the Storybook chrome and the component library never visually disagree.
- [`.storybook/manager.ts`](../../.storybook/manager.ts) — applies the theme, configures sidebar roots/collapse defaults matching the IA in §1 (`hooks`/`helpers` start collapsed since they're small), and enables the standard toolbar controls (zoom, eject, copy, fullscreen) that power the "Copy Example"/"Open in StackBlitz" affordances downstream.

## 11.2 Required config additions (not yet in repo — recommended next steps)

1. **Upgrade path:** `storybook@8.4` → `storybook@9` (the brief targets SB9+). Run `npx storybook@latest upgrade`; SB9 collapses `addon-essentials` into core and changes the manager theming API surface only slightly — `theme.ts`/`manager.ts` above are forward-compatible.
2. **`.storybook/main.ts` additions:**
   ```ts
   const config: StorybookConfig = {
     stories: [
       '../src/components/**/*.mdx',
       '../src/components/**/*.stories.@(ts|tsx)',
       '../src/patterns/**/*.mdx',
       '../src/foundations/**/*.mdx',
       '../src/overview/**/*.mdx',
     ],
     addons: [
       '@storybook/addon-links',
       '@storybook/addon-essentials',
       '@storybook/addon-interactions',
       '@storybook/addon-a11y',        // required for the §8 a11y program
       '@storybook/addon-themes',       // light/dark toolbar toggle wired to data-theme
       'storybook-dark-mode',           // syncs manager UI theme with preview theme
     ],
     staticDirs: ['../public'],          // og-images, favicon, downloadable tokens.json
   };
   ```
3. **`.storybook/preview.ts` additions:**
   ```ts
   import { withThemeByDataAttribute } from '@storybook/addon-themes';
   import { storySort } from './storySort'; // extracted order array from §1.1

   const preview: Preview = {
     parameters: {
       options: { storySort },
       backgrounds: { disable: true }, // themes handle bg via data-theme, not the bg addon
       a11y: { test: 'error' },        // CI fails the build on a11y violations
       docs: { theme: lightTheme },
     },
     decorators: [
       withThemeByDataAttribute({
         themes: { light: 'light', dark: 'dark' },
         defaultTheme: 'light',
         attributeName: 'data-theme',
       }),
     ],
   };
   ```
4. **Custom `DocsPage` template** replacing the default autodocs order with the exact tab order from §4 (Overview → Examples → Props & API → Accessibility → Tokens), via a shared `docs.page` override in `preview.ts` pointing at a `DocsContainer`/`DocsPage` wrapper component.
5. **Homepage redirect:** a manager addon (`register.tsx`) that changes the default landing story to `overview-welcome--docs` instead of the auto-generated "configure your project" screen, via `addons.register` + `Addon_TypesEnum.experimental_PAGE` or simply setting it as the first story in `storySort` combined with `previewInitialSelection`.
6. **Toolbar globals:** add a `locale` global (for the `LanguageSwitcher` dogfooding) and a `viewport` preset list matching the §9.1 breakpoints (375 / 834 / 1280 / 1536) so every story can be checked at the exact target widths from the Storybook toolbar, in addition to the in-doc `ResponsivePreview` block.

## 11.3 Branding assets checklist

- Favicon + OG image reflecting the Nixa UI mark (`public/favicon.svg`, `public/og-image.png`).
- `brandImage` in `theme.ts` pointed at an SVG wordmark once available (currently text-only `brandTitle`, which is a safe, dependency-free default).
- Custom 404/empty story-not-found panel matching the EmptyState component (dogfooding).

## 11.4 Build & deploy

- `build-storybook` output is a fully static site — deployable to Vercel/Netlify/GitHub Pages as `docs.nixa-ui.dev`.
- Versioned docs: each published npm major/minor triggers a CI job that runs `build-storybook` and publishes to `/v{version}/`, with the version selector (§3.2) reading a `versions.json` manifest of available builds.
- Chromatic (or Storybook's own Visual Tests addon) wired into CI for the visual regression matrix described in §9.7.
