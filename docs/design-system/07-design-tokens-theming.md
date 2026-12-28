# 7. Design Tokens & Theme Documentation

## 7.1 Token architecture (3 layers)

```
Layer 1 — Primitive tokens      raw values, never used directly in components
                                 e.g. --nixa-blue-600: #2563eb

Layer 2 — Semantic tokens       intent-based aliases consumed by components
                                 e.g. --nixa-color-primary: var(--nixa-blue-600)

Layer 3 — Component tokens      (optional, for complex components)
                                 e.g. --nixa-button-radius: var(--nixa-radius-md)
```

`src/tokens/tokens.css` implements both layers under the `--nixa-*` prefix: primitives first, then semantic tokens that reference them. The older `--mcl-*` names still resolve through `legacy.css` for one deprecation cycle.

## 7.2 `foundations/design-tokens` page structure

1. **What are tokens & why** (30-second explainer + diagram of the 3 layers above).
2. **Color tokens** — full table with live swatch, token name, CSS var, hex, contrast ratio vs. surface.
3. **Typography tokens** — font family, size scale, weight scale, line-height — each row rendered live.
4. **Spacing tokens** — the 8pt scale, each shown as a proportional bar.
5. **Radius tokens** — swatch chips showing the actual corner rounding.
6. **Shadow tokens** — elevation chips on a neutral card.
7. **Motion tokens** — duration/easing tokens with a "replay" button per row.
8. **Z-index tokens** — a simple stacking diagram (dropdown < sticky < overlay < modal < toast < tooltip).
9. **Consumption guide** — how to use tokens in: CSS Modules (`var(--nixa-color-primary)`), the `tokens` JS object, Tailwind (`theme()`/CSS-var-backed utilities), and inline style overrides.
10. **Export formats** — downloadable `tokens.json` (Style Dictionary-compatible) and Figma Variables sync note (see Figma Reference on each component).

## 7.3 `foundations/css-variables` page

A flat, `Ctrl+F`-friendly reference table of every CSS custom property, generated automatically from `tokens.css` (a small script parses the file and emits an MDX-consumable JSON so this page can never drift from source):

| Variable | Light value | Dark value | Category |
|---|---|---|---|
| `--nixa-color-primary` | `#2563eb` | `#3b82f6` | Color |
| `--nixa-color-surface` | `#ffffff` | `#0f172a` | Color |
| `--nixa-space-4` | `1rem` | `1rem` | Spacing |
| `--nixa-radius-lg` | `0.5rem` | `0.5rem` | Radius |
| `--nixa-shadow-md` | `0 4px 12px rgba(15,23,42,.12)` | `0 4px 12px rgba(0,0,0,.4)` | Shadow |

## 7.4 `foundations/tailwind-integration` page

Documents the bridge strategy for teams using Tailwind v4 alongside Nixa UI:

```css
/* app.css */
@import "tailwindcss";
@import "@nixa-ui/react/styles.css";

@theme {
  --color-primary: var(--nixa-color-primary);
  --radius-lg: var(--nixa-radius-lg);
  --spacing: var(--nixa-space-1); /* 0.25rem base, matches Tailwind's default scale */
}
```

- Explains that Nixa components ship their own CSS Modules (scoped, zero-specificity conflicts) so Tailwind utility classes can be layered on `className` freely for **layout only** (spacing/positioning around components), never to override internal component styles — call this out as a **Do/Don't**.
- Shows `cn()` helper usage for merging Tailwind classes conditionally on wrapper elements.
- Documents the recommended `@theme` mapping table (token → Tailwind theme key) so `bg-primary`, `rounded-lg`, `shadow-md` utilities resolve to the same values as Nixa components.

## 7.5 `foundations/theme-system` page

- Explains the `[data-theme="light|dark"]` attribute strategy (already implemented in `tokens.css`), plus a `system` mode that removes the attribute and defers to `prefers-color-scheme`.
- Documents `useTheme()` hook API (`{ theme, setTheme, resolvedTheme }`) and the `ThemeSwitcher` component as the recommended UI.
- **Custom theme guide**: shows how a consumer overrides only the semantic layer to re-skin Nixa UI without touching component code:

```css
[data-theme='brand-acme'] {
  --nixa-color-primary: #7c3aed;
  --nixa-radius-md: 0.25rem;
}
```

- Live **Theme Playground** embed: a control panel (color pickers for primary/secondary/danger, radius slider, font selector) that live-patches CSS variables on a preview canvas of 6–8 components — lets users design their own theme without writing code, then **Export CSS** / **Copy tokens.json**.

## 7.6 Documentation of the two current gaps to close before "premium" launch

- `cn` and `spaceVar` helpers are referenced in the target IA but don't yet exist in `src/`. Recommendation: add `src/helpers/cn.ts` (thin `clsx`/`tailwind-merge` wrapper) and `src/helpers/spaceVar.ts` (`spaceVar(4) → 'var(--nixa-space-4)'`) so the Helpers sidebar section has real content, not placeholders.
- Tailwind v4 isn't yet a devDependency; needed only for the **docs site itself** and the integration guide's live examples, not for the component library's runtime (which should stay framework-agnostic CSS Modules).
