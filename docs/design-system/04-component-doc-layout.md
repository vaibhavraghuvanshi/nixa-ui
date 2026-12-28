# 4. Component Documentation Layout

Every component page (`components/<category>/<Component>`) is generated from the shared `templates/Component.mdx` (see §5) and follows this exact anatomy. Sections are tabs where noted to keep the page scannable; everything else is a single scrollable doc.

## 4.1 Page anatomy

```
┌─────────────────────────────────────────────────────────────────┐
│ Breadcrumb: Components / Forms / Select                         │
│                                                                   │
│ HERO                                                             │
│  Select                                    [Stable] [WCAG AA ✓] │
│  A searchable single/multi-value dropdown built on Popover +     │
│  Listbox semantics.                                              │
│  [npm i @nixa-ui/react]  Bundle: 3.2kb gz  v0.1.0  Deps: 1       │
│  [Copy Import] [GitHub Source] [Figma] [StackBlitz] [CodeSandbox]│
│                                                                   │
│ ┌── Tabs ─────────────────────────────────────────────────────┐ │
│ │ Overview | Examples | Props & API | Accessibility | Tokens  │ │
│ └───────────────────────────────────────────────────────────────┘
│                                                                   │
│ [Overview tab]                                                   │
│  Installation → Import → Usage → Live Preview (canvas)           │
│  → Interactive Controls (Storybook addon-controls, inline)       │
│  → Variants → Sizes → States (default/hover/focus/disabled/error)│
│  → Composition → Responsive Examples → Dark Mode                 │
│  → Performance Notes → Design Tokens Used → Related Components   │
│                                                                   │
│ [Examples tab]  → real-world recipes (see 4.4)                   │
│ [Props & API tab] → full props table, Events table                │
│ [Accessibility tab] → role/aria map, keyboard table, contrast     │
│ [Tokens tab] → token list consumed, with live swatches            │
└─────────────────────────────────────────────────────────────────┘
```

## 4.2 Hero block

- **Title + status badges:** `Stable` / `Beta` / `Experimental` / `Deprecated`, plus a WCAG conformance badge (`AA ✓`) sourced from the a11y audit table (§8).
- **One-line description** — always answers "what is this and when do I use it," never restates the name.
- **Dev-experience strip** (per the brief's "Every page should expose…"):
  - Import statement chip: `import { Select } from '@nixa-ui/react'` with a **Copy Import** button.
  - Package name, current version, bundle size (`size-limit`/`bundlephobia`-style, computed in CI and injected as MDX front-matter data), dependency count + list on hover.
  - Accessibility score (derived from the audit: `AA`, `AA (partial)`, or `Needs review`).
  - Action row: **Copy Import**, **Copy Example** (copies the first live-preview snippet), **Open in StackBlitz**, **Open in CodeSandbox**, **GitHub Source** (deep link to the exact file), **Figma Design** (deep link to the component's Figma node, via `figma-url` front-matter).

## 4.3 Overview tab (main narrative)

1. **Overview** — purpose, when to use vs. not use (e.g. Select vs. Autocomplete vs. MultiSelect — a short comparison callout).
2. **Installation** — reminder that it's part of the single package; no separate install unless tree-shaken sub-path exports exist.
3. **Import** — copyable code block.
4. **Usage** — minimal "hello world" example.
5. **Live Preview** — Storybook `Canvas`/`Story` embed, isolated, theme-aware (re-renders on global theme toggle).
6. **Interactive Controls** — the Storybook Controls addon table rendered inline (`<Controls />` doc block), letting users tweak props live next to the preview.
7. **Variants** — visual grid of all `variant` values (e.g. Button: primary/secondary/ghost/outline/danger).
8. **Sizes** — visual row of all `size` values (sm/md/lg…).
9. **States** — default, hover, focus-visible, active, disabled, loading, error/invalid, read-only — shown as a static state matrix grid (screenshot-stable via Chromatic).
10. **Accessibility** *(summary here, full detail in the Accessibility tab)* — one paragraph + link.
11. **Keyboard Support** *(summary table, full table in Accessibility tab)*.
12. **Examples** *(teaser, full set in Examples tab)*.
13. **Composition** — how this component composes with others (e.g. `Select` inside a `FormField` with `Label`/`HelperText`/`ErrorMessage`).
14. **Responsive Examples** — the component at mobile/tablet/desktop, called out explicitly if behavior changes (e.g. `Modal` becomes a bottom sheet on mobile).
15. **Dark Mode** — side-by-side light/dark screenshot pair, plus any dark-mode-specific notes (e.g. reduced shadow intensity).
16. **Design Tokens Used** — compact table (see §4.6).
17. **Performance Notes** — e.g. "virtualizes options above 200 items," "memoized via `React.memo`," "no layout thrash on open/close."
18. **Related Components** — chip list, bidirectional (see §1.2).

## 4.4 Examples tab

Real-world, task-oriented recipes, not just prop demos — e.g. for `Select`: "Country picker with flags," "Async-loaded options with debounce," "Form field with validation error." Each recipe is a full runnable story with a short intro sentence, sourced from `<Component>.examples.stories.tsx`.

## 4.5 Props & API tab

- **Props table** columns: `Name`, `Type`, `Default`, `Required`, `Description`. Types link to shared type docs (e.g. `Size` → `foundations/design-tokens#sizes`). Auto-generated from TSDoc via `react-docgen-typescript` + Storybook's `ArgTypes`/`autodocs`, hand-annotated only where inference is weak.
- **Events table** — for components exposing callbacks (`onChange`, `onOpenChange`, etc.): `Event`, `Payload type`, `When it fires`.
- **CSS Modules / class hooks** — for advanced overrides: exposed `className` slots, and any `data-*` attributes usable for styling hooks (`data-state`, `data-invalid`, etc.).

## 4.6 Design tokens table format

| Token | CSS variable | Used for |
|---|---|---|
| `color.primary` | `--nixa-color-primary` | Focus ring, selected option background |
| `radius.md` | `--nixa-radius-md` | Trigger + listbox corners |
| `shadow.md` | `--nixa-shadow-md` | Listbox popover elevation |
| `space.2` | `--nixa-space-2` | Option vertical padding |

Rendered with a live color/shadow/radius swatch next to each row, and a "view all tokens" link to `foundations/design-tokens`.

## 4.7 Accessibility tab

See §8.2 for the full per-component template (role, ARIA attributes, keyboard table, focus management, contrast results, screen-reader notes).

## 4.8 Callout system used throughout

| Callout | Use for |
|---|---|
| 💡 **Tip** | Non-obvious best practice |
| ⚠️ **Warning** | Breaking-change risk, footgun, perf cliff |
| 📝 **Note** | Neutral clarifying context |
| ✅ **Do** / ❌ **Don't** | Paired usage guidance, always shown side-by-side in a 2-col grid |

Implemented as MDX components (`<Callout type="tip">…</Callout>`) — see §5.

## 4.9 Footer of every component page

`Source Code` (GitHub permalink to line range) · `Figma Reference` · last-updated date + doc author · "Improve this page" link (opens GitHub edit view on the MDX file).
