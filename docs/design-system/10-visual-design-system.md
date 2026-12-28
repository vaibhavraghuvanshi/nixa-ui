# 10. Visual Design System (Docs Portal Skin)

This governs the **documentation portal's own chrome** (header, sidebar, homepage, MDX prose). Component visuals themselves come from the library's own tokens (§7) — the portal skin is built from the *same* semantic tokens so the site is a living example of the library, not a separate design.

## 10.1 Color palette

| Role | Light | Dark | Usage |
|---|---|---|---|
| `primary` | `#2563eb` | `#3b82f6` | Links, active nav, primary buttons, focus ring |
| `secondary` | `#64748b` | `#94a3b8` | Secondary actions, muted icons |
| `success` | `#16a34a` | `#4ade80` | Stable badges, passing a11y checks |
| `warning` | `#d97706` | `#fbbf24` | Beta badges, deprecation notices |
| `danger` | `#dc2626` | `#f87171` | Breaking-change callouts, error states |
| `info` | `#0284c7` | `#38bdf8` | Note callouts |
| `text` | `#0f172a` | `#f8fafc` | Body copy |
| `text-muted` | `#64748b` | `#94a3b8` | Captions, meta info |
| `surface` | `#ffffff` | `#0f172a` | Page/card background |
| `surface-muted` | `#f8fafc` | `#1e293b` | Sidebar, code block background |
| `border` | `#cbd5e1` | `#334155` | Dividers, card outlines |

All pairs verified ≥ 4.5:1 for text, ≥ 3:1 for non-text UI, in both themes (documented live on `foundations/colors`). These map 1:1 onto the existing `--nixa-color-*` tokens — the palette is not new, it's the existing one presented with contrast data and semantic naming guidance.

**Accent restraint:** primary blue is the *only* saturated hue used for interactive affordances; success/warning/danger/info are reserved strictly for status semantics, never decoration — keeps the "professional, minimal gradients" mandate.

## 10.2 Typography scale

| Token | Size | Line-height | Usage |
|---|---|---|---|
| `display` | 3rem / 48px | 1.1 | Homepage hero only |
| `3xl` | 1.875rem / 30px | 1.25 | Page H1 |
| `2xl` | 1.5rem / 24px | 1.25 | Section H2 |
| `xl` | 1.25rem / 20px | 1.4 | H3 / card titles |
| `lg` | 1.125rem / 18px | 1.5 | Lead paragraph |
| `md` | 1rem / 16px | 1.5 | Body |
| `sm` | 0.875rem / 14px | 1.5 | Meta, captions, table cells |
| `xs` | 0.75rem / 12px | 1.5 | Badges, kbd hints |

Font stack: system-ui by default (already in `tokens.css`); docs portal adds a monospace stack (`ui-monospace, "SF Mono", "JetBrains Mono", monospace`) for code, tokens, and prop types — never mixed with body copy inline without a `<code>` treatment (subtle `surface-muted` background, `radius-sm`, `sm` padding).

Heading weight `semibold` (600), body `regular` (400), emphasis `medium` (500) — bold (700) reserved for numbers/stats only, keeping prose calm.

## 10.3 Spacing (8-point system)

Directly reuses `--nixa-space-*`: `4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48px` (extended with `64/96` for section rhythm on the homepage). Component internal padding always a multiple of 4; layout gaps always a multiple of 8.

## 10.4 Radius

`sm 4px` (chips, kbd) · `md 6px` (inputs, buttons) · `lg 8px` (cards) · `xl 12px` (hero panels, modals, command palette) · `full` (avatars, pills, badges). Large rounded corners per the brief apply specifically to **cards/panels (`xl`)**, not to small controls, preserving hierarchy.

## 10.5 Elevation / shadow

`sm` for resting cards, `md` for hover/popovers, `lg` for modals/command palette/drawers — matches existing `--nixa-shadow-*`. No shadow ever paired with a heavy border; use one or the other to avoid visual noise.

## 10.6 Glass effect (used sparingly, exactly two places)

1. Sticky header once scrolled (`backdrop-filter: blur(12px)`, `surface/80%`).
2. Command palette scrim backdrop.

Never on cards, sidebars, or content surfaces — keeps glass a *wayfinding* cue (floating chrome) rather than a decorative trend applied everywhere.

## 10.7 Iconography

- Single icon set (Lucide recommended — MIT, tree-shakeable, matches the existing `Icon` primitive's likely wrapper pattern) at two fixed sizes: 16px (inline/leaf rows) and 20–24px (nav groups, buttons).
- 1.5–1.75px stroke weight, no filled icons except small status dots.
- Category icons (one per Components group) are fixed and documented on `foundations/icons` as a reference sheet so authors don't improvise.
- Every icon usage must have either visible text or an `aria-label`/`sr-only` label — documented as a rule on the Icons foundation page.

## 10.8 Motion guidelines

| Interaction | Duration | Easing | Notes |
|---|---|---|---|
| Hover (buttons, cards) | 150ms | `ease-out` | Opacity/shadow/translate only, never layout-shifting |
| Sidebar active indicator | 180ms | spring (`stiffness 500, damping 35`) | `layoutId` shared-element slide |
| Disclosure expand/collapse | 200ms | `ease-in-out` | Height auto via measured content |
| Modal/Drawer/Palette enter | 200ms | `ease-out`, scale 0.98→1 + fade | Exit slightly faster (150ms) |
| Page/section scroll-reveal | 300–400ms | `ease-out`, y:12→0 stagger 40ms/child | Only on first view, `useInView` once:true |
| Theme toggle icon | 200ms | crossfade/path morph | — |

Global rule: everything checks `prefers-reduced-motion` / Framer Motion's `useReducedMotion()` and degrades to opacity-only or instant. Motion is a **wayfinding accent**, never required to understand content — every animated state has an immediate static end-state equivalent.

## 10.9 Grid & layout

12-column fluid grid, `max-width: 1280px` content container, `24px` gutters desktop / `16px` mobile. Cards align to a 4/8/12-col span system documented on `patterns/responsive-layout`.
