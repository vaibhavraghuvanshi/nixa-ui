# 5. MDX Documentation Templates

## 5.1 Shared MDX component library

A small `docs/mdx-components` module exposes the vocabulary every doc page is written with, registered globally via Storybook's MDX provider so authors never hand-roll markup:

```tsx
// .storybook/mdx-components.tsx
export { Callout } from './blocks/Callout';           // Tip / Warning / Note / Do / Don't
export { DoDontGrid } from './blocks/DoDontGrid';       // side-by-side ✅/❌ pairs
export { PropsTable } from './blocks/PropsTable';       // wraps <ArgTypes/> with extra columns
export { TokensTable } from './blocks/TokensTable';     // token name + swatch + usage
export { KeyboardTable } from './blocks/KeyboardTable'; // key + action
export { DevInfoBar } from './blocks/DevInfoBar';       // import/bundle size/version/a11y strip
export { CopyButton } from './blocks/CopyButton';
export { StackblitzButton, CodeSandboxButton } from './blocks/OpenInButtons';
export { StatusBadge } from './blocks/StatusBadge';     // Stable/Beta/Experimental/Deprecated
export { RelatedComponents } from './blocks/RelatedComponents';
export { ResponsivePreview } from './blocks/ResponsivePreview'; // desktop/tablet/mobile frame switcher
export { ThemePreview } from './blocks/ThemePreview';   // light/dark side-by-side
```

These sit alongside Storybook's built-in doc blocks (`Meta`, `Title`, `Subtitle`, `Description`, `Primary`, `Controls`, `Stories`, `ArgTypes`, `Source`, `Canvas`).

## 5.2 `templates/Component.mdx` (canonical template)

See [`templates/Component.mdx`](./templates/Component.mdx) for the literal file. Every new/updated component doc starts by duplicating it and filling in the placeholders — this guarantees IA parity across all 72 components.

## 5.3 `templates/Pattern.mdx` (canonical template)

See [`templates/Pattern.mdx`](./templates/Pattern.mdx) — used for the 11 Patterns pages (Forms, Responsive Layout, Dashboard Layout, Navigation, Loading States, Error States, Empty States, Accessibility, Theming, Responsive Design, Composition).

## 5.4 Front-matter contract

Every `Component.mdx` declares machine-readable metadata consumed by the homepage stats generator, the search index, and the dev-info strip:

```mdx
export const meta = {
  status: 'stable',            // stable | beta | experimental | deprecated
  category: 'forms',
  a11y: 'AA',                  // AA | AA-partial | needs-review
  bundleSize: '3.2kb',
  dependencies: ['@floating-ui/react'],
  figmaUrl: 'https://figma.com/file/…/Select',
  relatedComponents: ['Autocomplete', 'MultiSelect', 'Dropdown'],
  sinceVersion: '0.1.0',
};
```

This object is imported by the search indexer (§6) and by `scripts/generate-stats.ts` (§2) — the two consumers that make homepage numbers and search results self-updating rather than hand-maintained.

## 5.5 Authoring rules (enforced via `eslint-plugin-mdx` + a custom remark lint)

1. Every `## Props & API` section must contain a `<PropsTable/>` (or explicit `<Note>No props.</Note>` for prop-less components like layout primitives).
2. Every page must have exactly one `<DevInfoBar/>` in the hero.
3. Headings follow the fixed order in §4.1 — a remark plugin fails CI if `## Accessibility` appears before `## Usage`, etc.
4. Code samples must be valid TypeScript (`remark-mdx-code-blocks` + `tsc --noEmit` on extracted snippets in CI) so nothing in the docs ever silently rots.
5. Every `<Callout type="warning">` for a breaking change must include a `since`/`until` version range.
