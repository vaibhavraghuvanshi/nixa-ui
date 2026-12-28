# 12. Folder Structure Recommendations & Scalability Strategy

## 12.1 Recommended repo layout for the docs layer

```
nixa-ui/
├─ .storybook/
│  ├─ main.ts
│  ├─ preview.ts
│  ├─ manager.ts                 ← new (§11)
│  ├─ theme.ts                   ← new (§11)
│  ├─ storySort.ts               ← new, exports the order array from §1.1
│  └─ mdx-components.tsx         ← new, registers the §5.1 MDX block library
│     blocks/
│       Callout.tsx  DoDontGrid.tsx  PropsTable.tsx  TokensTable.tsx
│       KeyboardTable.tsx  DevInfoBar.tsx  CopyButton.tsx  OpenInButtons.tsx
│       StatusBadge.tsx  RelatedComponents.tsx  ResponsivePreview.tsx  ThemePreview.tsx
│
├─ src/
│  ├─ components/<Category>/<Component>/
│  │    Component.tsx  Component.module.css  Component.types.ts
│  │    Component.stories.tsx        (Default, Playground, Variants, Sizes, States…)
│  │    Component.examples.stories.tsx   ← new, real-world recipes (§4.4)
│  │    Component.mdx                    ← new, the doc page (§5.2 template)
│  │    Component.test.tsx
│  │    index.ts
│  │
│  ├─ overview/            ← new: 9 MDX pages (Welcome, Getting Started, …)
│  ├─ foundations/         ← new: 12 MDX pages (Colors, Typography, …)
│  ├─ patterns/            ← new: 11 MDX pages + optional supporting demo components
│  ├─ hooks/  (existing)   + hooks/useMediaQuery.mdx, hooks/useTheme.mdx
│  ├─ helpers/             ← new: cn.ts, spaceVar.ts + matching .mdx + .stories.tsx
│  └─ tokens/  (existing)
│
├─ scripts/
│  ├─ generate-stats.ts          ← new (§2), powers homepage statistic cards
│  ├─ build-search-index.ts      ← new (§6.3)
│  └─ generate-css-vars-table.ts ← new (§7.3)
│
├─ public/
│  ├─ favicon.svg  og-image.png
│  └─ tokens.json                ← generated, downloadable Style-Dictionary export
│
└─ docs/
   └─ design-system/             ← THIS proposal (living reference for contributors)
```

## 12.2 Why `.mdx` lives beside the component, not in a separate `/docs` tree

Keeps the doc, the story, and the implementation in one PR diff — a component change that breaks a documented example is caught immediately, and `git blame`/ownership stays simple. The generated **site** structure (Overview/Foundations/Components/Hooks/Helpers/Patterns) is a Storybook `title`-prefix concern, entirely decoupled from filesystem location.

## 12.3 Scalability strategy for future "Premium" components

The brief implies Nixa UI may grow a paid/premium tier (advanced DataGrid, Charts, Kanban variants, Rich Text Editor, etc.). Recommended structure to support that **without restructuring the free catalog**:

```
src/
├─ components/            ← free/core catalog (current 8 categories)
└─ premium/               ← new top-level, same internal conventions
     components/<Category>/<Component>/  (identical file shape)
```

- **Sidebar:** add a 9th top-level group `💎 Premium` (or per-category `Pro` badges next to items, e.g. "DataTable Pro") — decide based on whether premium components are *new* components or *upgraded variants* of existing ones. Given the current catalog already has `DataTable`, likely the latter → prefer **badges on existing items** (`<StatusBadge status="pro"/>`) plus a dedicated `Premium` overview page explaining the upgrade, rather than fragmenting the IA.
- **Access gating in docs:** premium component `.mdx` pages render fully (props, examples, code) but the **Live Preview** canvas shows a blurred/watermarked overlay with an "Unlock Premium" CTA for unauthenticated/free viewers — a pattern lifted from MUI X / AG Grid docs.
- **Licensing metadata:** extend the front-matter contract (§5.4) with `tier: 'free' | 'premium'`, consumed by both the docs gating logic and the `scripts/generate-stats.ts` homepage counters ("72 free · 12 premium").
- **Versioning stays unified:** premium components ship in the same package/majors as free ones (avoids a second install + version-matrix headache); license key just unlocks runtime features, not availability of the bundle.
- **Search & stats scale automatically** because both are generated from the filesystem/front-matter, not hand-maintained lists — adding a premium category requires zero changes to §2's stat cards or §6's index beyond the new `tier` field.

## 12.4 General scalability principles baked into this IA

1. **Everything derived, nothing hand-counted** — homepage stats, CSS variable tables, and search index are all generated from source at build time (§2, §6.3, §7.3), so the docs can never say "72 components" while shipping 90.
2. **One template, many instances** — `templates/Component.mdx` and `templates/Pattern.mdx` mean adding component #73 or pattern #12 is "copy template, fill placeholders," not "invent a new page shape."
3. **Category-based routing, not component-count-based** — the 8 Components categories can absorb new components indefinitely without new top-level nav entries (a `Forms` category with 17 or 40 items looks/works the same to the sidebar).
4. **Versioned static output** (§11.4) means historical docs never break as the IA evolves — v2's homepage redesign doesn't retroactively change what a v1 user sees.
5. **MDX block library is the extension point** — new doc capabilities (e.g. a future "Performance Benchmarks" section) are added as one new `blocks/*.tsx` component and one new heading in the template, propagating to all pages via the shared template rather than 72 manual edits.
