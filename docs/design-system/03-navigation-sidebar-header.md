# 3. Sidebar & Header Design

## 3.1 Sidebar

```
┌───────────────────────────────┐
│ ⚡ Nixa UI          v0.1.0 ▾  │  ← brand + version selector
│ ┌───────────────────────────┐ │
│ │ 🔍 Search…            ⌘K │ │  ← inline search, opens palette
│ └───────────────────────────┘ │
│                                │
│ ★ Favorites            (2) ▾  │  ← collapsible, user-pinned items
│   • Button                    │
│   • DataTable                 │
│                                │
│ 🕘 Recently viewed          ▾ │  ← last 5, session-persisted (localStorage)
│   • Modal                     │
│   • Select                    │
│                                │
│ 🏠 Overview                 ▾ │
│   Welcome                     │
│   Getting Started             │
│   …                           │
│                                │
│ 🎨 Foundations              ▾ │
│   Colors                      │
│   …                           │
│                                │
│ 🧩 Components               ▾ │
│   ▸ Foundation (11)           │
│   ▸ Buttons (5)               │
│   ▸ Forms (17)                │
│   ▸ Navigation (8)            │
│   ▸ Display (13)              │
│   ▸ Feedback (6)              │
│   ▸ Data (6)                  │
│   ▸ Utilities (7)             │
│                                │
│ 🪝 Hooks                    ▾ │
│ 🛠 Helpers                  ▾ │
│ 📚 Patterns                 ▾ │
│                                │
├───────────────────────────────┤
│ [ ⇤ Collapse ]     [Theme ◐]  │  ← footer utilities
└───────────────────────────────┘
```

### Behavior spec

| Feature | Spec |
|---|---|
| **Icons** | Every top-level group has a distinct Lucide/Nixa icon (24px), every leaf component row shows a tiny 16px monochrome glyph representing its category (kept subtle, `text-muted`). |
| **Nested groups** | Two levels max (Group → Subgroup → Item) to avoid disclosure fatigue. Groups persist expand/collapse state in `localStorage`. Active group auto-expands on route match. |
| **Active indicator** | 2px left border in `--nixa-color-primary` + bold text + tinted background (`primary/8%`) on the active row. Animated with a Framer Motion `layoutId="sidebar-active"` so the highlight *slides* between items instead of popping (~180ms spring). |
| **Favorites** | Star icon appears on row hover / focus; toggling adds to a pinned "Favorites" section at the top. Stored per-browser in `localStorage`, later syncable to account if auth is added. |
| **Search** | Inline field is a lightweight filter (fuzzy match against visible tree, highlights matches, auto-expands matching groups) — separate from the full ⌘K palette which searches props/tokens/docs too. |
| **Recently viewed** | Auto-tracked on every docs-page view, capped at 5, most-recent-first, de-duplicated. |
| **Smooth animations** | Expand/collapse uses height auto-animation (Framer Motion `AnimatePresence` + measured height, 200ms ease); icons rotate 90° on chevron toggle. |
| **Responsive collapse** | ≥1280px: fixed 280px sidebar, always visible. 768–1279px: collapsible to a 64px icon rail (labels appear in a tooltip/flyout on hover). <768px: sidebar becomes a slide-in `Drawer` (nixa `Drawer` component reused) triggered by a hamburger in the header, with a scrim and swipe-to-close. |
| **Keyboard** | `↑/↓` moves focus between rows, `→` expands a group / enters it, `←` collapses, `Enter` navigates, `/` focuses the inline search, all with visible focus rings (2px, `primary`, 2px offset). |

### Component composition (dogfooding)
The sidebar itself is built from existing Nixa primitives: `Box`/`Stack` for layout, `Divider` between sections, `Badge` for counts, `Tooltip` for collapsed-rail labels, `Drawer` for mobile, `Accordion`-like disclosure semantics for groups (custom but a11y-matching `Collapse`).

## 3.2 Top Navigation (sticky header)

```
┌──────────────────────────────────────────────────────────────────────────┐
│ ☰  ⚡ Nixa UI   🔍 Search components, props, tokens…  ⌘K   v0.1.0 ▾  ☀/☾  🌐  GitHub  NPM  Figma  🔔  ⋮ │
└──────────────────────────────────────────────────────────────────────────┘
```

| Element | Spec |
|---|---|
| **Hamburger (☰)** | Visible <1280px only; toggles the mobile sidebar drawer. |
| **Logo** | Wordmark + mark, links to homepage; subtle scale-down (0.98) on click. |
| **Search** | Persistent pill input, `⌘K`/`Ctrl+K` hint rendered as a `<kbd>` on the right edge of the field; clicking or shortcut opens the full command palette (§6). |
| **Version Selector** | Dropdown (`Select`) showing current version + list of prior majors/minors, each linking to that version's archived docs build (via versioned static hosting, e.g. `/v0/`, `/v1/`). |
| **Theme Toggle** | Sun/Moon animated icon toggle (Framer Motion path morph or crossfade, ~200ms), 3-state: Light / Dark / System, long-press or right-click reveals System option (or a small chevron for the 3rd state). Persists via `useTheme` hook + `localStorage`, respects `prefers-color-scheme` by default. |
| **Language Switcher** | Uses the `LanguageSwitcher` utility component; docs itself can ship EN-only initially with the switcher demonstrated live (dogfooding) and wired to i18n once translated docs exist. |
| **GitHub / NPM / Figma** | Icon buttons (IconButton) with tooltips, open in new tab, show live star/version count fetched at build time (ISR) with graceful static fallback. |
| **Command Menu (⌘K)** | Same trigger as search but framed as a general-purpose action launcher — see §6 for the full spec (it's not just search, it's also "Go to component X", "Toggle theme", "Copy install command", etc.). |
| **Notifications (🔔)** | Bell icon with a dot badge for unread release notes / breaking changes; opens a small popover list ("DataTable virtualization shipped", "Breaking: Select `options` prop renamed"), each dismissible, backed by a local "seen changelog entries" cursor. |
| **Overflow (⋮)** | On narrower desktop widths, GitHub/NPM/Figma/Notifications collapse into an overflow `Menu`. |

### Sticky behavior
- `position: sticky; top: 0`, `backdrop-blur` + translucent surface (`surface/80%`) once the page scrolls past 0, with a 1px bottom border that fades in — a subtle glass effect (the **only** place glassmorphism is used, per the "glass effects only where appropriate" guideline).
- Height: 64px desktop, 56px mobile.
- On fast scroll-down past the hero, header can auto-hide and reappear on scroll-up (optional, disabled if it conflicts with the mobile drawer trigger reachability — recommend keeping always-visible for a documentation site where users scan content, not scroll long feeds).

## 3.3 Responsive summary

| Breakpoint | Sidebar | Header |
|---|---|---|
| Desktop ≥1280px | Fixed, expanded, 280px | Full header, search pill ~360px wide |
| Tablet 768–1279px | Collapsible icon rail (64px) ↔ expanded overlay | Full header, search pill ~240px, some icons overflow into `⋮` |
| Mobile <768px | Off-canvas `Drawer`, opened via ☰ | Compact: logo, search icon (expands to full-width overlay input), ⌘K hint hidden, theme toggle, ☰ menu for the rest |
