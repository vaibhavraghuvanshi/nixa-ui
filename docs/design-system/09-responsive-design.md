# 9. Responsive Design — Desktop / Tablet / Mobile

## 9.1 Breakpoints

| Name | Range | Primary devices |
|---|---|---|
| `mobile` | `< 768px` | Phones |
| `tablet` | `768px – 1279px` | Tablets, small laptops |
| `desktop` | `≥ 1280px` | Laptops, monitors |
| `wide` | `≥ 1536px` | Large monitors (content stays capped at 1280px, extra space becomes margin) |

Matches Tailwind v4 defaults (`md`, `xl`, `2xl`) so the docs site and consumer apps share one mental model; internally driven by the `useMediaQuery` hook for JS-level responsive logic (e.g. Modal → bottom sheet swap) and CSS `@container`/media queries for pure layout.

## 9.2 Homepage across breakpoints

**Desktop (≥1280px):** full layout as in §2.1 — 5-up stat cards, 4-up category grid, 2-col Recent Updates/Popular Components.

**Tablet (768–1279px):** stat cards wrap to 3+2, category grid becomes 3-up → 2-up near 768px, the two-column widget row (Recent Updates/Popular, Latest Release/Roadmap) stacks to single column, sidebar defaults to collapsed icon rail.

**Mobile (<768px):** everything single column; hero CTAs stack full-width; stat cards become a horizontally swipeable carousel (2 visible + peek); category grid single column with compact rows instead of large cards; search bar becomes a tappable field that opens the full-screen command palette; theme preview strip becomes a simple before/after toggle rather than a scroll strip.

## 9.3 Sidebar/header across breakpoints — see §3.3 (summary table reproduced)

| | Desktop | Tablet | Mobile |
|---|---|---|---|
| Sidebar | Fixed 280px | Icon rail 64px, expands on hover/tap | Off-canvas Drawer via ☰ |
| Header | Full, ~360px search | Full, icons may overflow to `⋮` | Compact: logo + search icon + theme + ☰ |

## 9.4 Component doc page across breakpoints

**Desktop:** two-column feel — main content column (max 760px measure for readability) + a sticky right-hand **on-this-page** mini-TOC (auto-generated from headings, scroll-spy highlighted).

**Tablet:** right-hand TOC collapses into a collapsible "On this page" disclosure pinned under the hero; content column expands to fill.

**Mobile:** TOC becomes a `Select`-style jump menu at the top of the page; hero dev-info strip switches from a horizontal row to a 2-column grid to a stacked list as needed; tabs (Overview/Examples/Props/A11y/Tokens) become horizontally scrollable with snap points and a fade-edge affordance instead of wrapping.

## 9.5 Component **preview canvases** themselves

Every `Canvas`/`Story` embed includes a device-frame switcher (`ResponsivePreview` MDX block, §5.1) with three preset viewport widths (375 / 834 / 1280) plus a free-drag resize handle — letting readers see, e.g., how `Navbar` collapses into a hamburger, or how `DataTable` switches to a stacked card list, without leaving the doc.

## 9.6 Touch & pointer considerations

- Minimum touch target 44×44px on all interactive docs chrome (sidebar rows, header icons, tab triggers) even though desktop pointer targets can be visually smaller — achieved via padding, not just visual size.
- Hover-only affordances (favorite star, row actions) always have a keyboard/touch equivalent (long-press or a persistent low-opacity icon on touch devices, detected via `(hover: none)` media query).
- Command palette and Drawer both support swipe-to-dismiss on touch.

## 9.7 Testing matrix

Chromatic/Storybook visual snapshots pinned at 375px, 834px, 1280px, 1920px for: Homepage, one representative page per component category, and the command palette — catching regressions at all three target breakpoints on every PR.
