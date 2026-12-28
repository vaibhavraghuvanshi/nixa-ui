# 6. Search Experience — Command Palette

## 6.1 Trigger

- `⌘K` (macOS) / `Ctrl K` (Windows/Linux), plus a visible search affordance in both the header and sidebar (clicking either opens the same palette).
- Global listener registered once at the Storybook manager/preview root; ignored while focus is inside a text input unless it's the search field itself (standard "don't hijack typing" rule), except the reserved shortcut which always works.

## 6.2 Visual spec

```
┌──────────────────────────────────────────────────────────┐
│  🔍  Search components, props, hooks, tokens…            │
├──────────────────────────────────────────────────────────┤
│  COMPONENTS                                                │
│   🧩 Select              Forms                     ↵      │
│   🧩 MultiSelect         Forms                     ↵      │
│  PROPS                                                      │
│   ⚙ Select.multiple      boolean prop on Select    ↵      │
│  TOKENS                                                     │
│   🎨 color.primary       #2563eb                    ↵      │
│  DOCS                                                       │
│   📄 Theming pattern      Patterns                  ↵      │
│  ACTIONS                                                    │
│   🌓 Toggle theme                                    ↵      │
│   📋 Copy install command                            ↵      │
├──────────────────────────────────────────────────────────┤
│  ↑↓ Navigate   ↵ Select   esc Close        Powered by Nixa │
└──────────────────────────────────────────────────────────┘
```

- Centered modal, `max-width 640px`, `radius-xl`, `shadow-lg`, backdrop blur + dim scrim.
- Opens/closes with a scale+fade (0.98→1, 150ms, spring-ish ease) — Raycast/Spotlight feel, never a hard cut.
- Results grouped by type with sticky group labels; fuzzy matched (subsequence highlighting) — matched characters bolded/colored.
- Empty state: "No results for '{query}'" + 3 suggested popular searches (Button, Theming, Installation).
- Recent searches shown when the query is empty (last 5, localStorage).

## 6.3 What it indexes

| Source | Fields indexed | Example |
|---|---|---|
| Components | name, category, description, aliases | "Select" matches "dropdown", "picker" |
| Props | component + prop name + type + description | "multiple" → Select.multiple |
| Stories | story title | "Select / Async Options" |
| Hooks | name, signature, description | `useMediaQuery` |
| Helpers | name, signature | `cn`, `tokens`, `spaceVar` |
| Tokens | token name, CSS var, value | `color.primary` |
| Docs pages | title, headings, first 200 chars | "Getting Started" |
| Examples/Patterns | title, components used | "Dashboard Layout" |

**Index build:** a build-time script (`scripts/build-search-index.ts`) walks `*.mdx`, `*.stories.tsx` front-matter/`meta`, `tokens/tokens.css`, and `hooks/index.ts` exports, emitting `search-index.json`. Client search runs on this static index via a lightweight fuzzy matcher (e.g. `fuse.js` or a hand-rolled ranked-subsequence matcher — no server round trip, sub-10ms).

## 6.4 Ranking

1. Exact name match (component/prop/hook) — top.
2. Prefix match.
3. Fuzzy subsequence match in name.
4. Match in description/body (lower weight).
5. Tie-break by category priority: Components > Hooks/Helpers > Foundations > Patterns > Overview.

## 6.5 Actions (not just navigation)

The palette doubles as a command runner, matching the brief's "similar to Raycast/Linear":
- `Toggle theme` (light/dark/system)
- `Copy install command`
- `Go to Changelog`
- `Open GitHub` / `Open NPM` / `Open Figma`
- `Toggle sidebar`
- Component quick actions when a component result is focused: `Open`, `Copy import`, `Open in StackBlitz` (shown as inline secondary buttons on the row, or via a `Tab`-accessible action menu).

## 6.6 Accessibility

- Full `role="dialog"` + `aria-modal="true"`, labelled by a visually-hidden "Search" heading.
- Listbox semantics: input has `role="combobox"` + `aria-expanded`/`aria-controls`; results container `role="listbox"`; rows `role="option"` with `aria-selected`.
- Focus trapped inside the dialog; `Esc` restores focus to the trigger; screen readers announce result count on query change via a polite live region ("12 results").
- Fully operable with keyboard only; no hover-only affordances for the actions rows (always visible on keyboard focus).

## 6.7 Mobile behavior

On <768px, the palette becomes a full-screen overlay (not a centered modal) triggered by a search icon in the compact header, with a large touch-friendly input and native mobile keyboard `search` type.
