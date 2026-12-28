# Nixa UI — Design System Documentation Portal Proposal

This folder contains the complete UI/UX proposal for turning Storybook into **Nixa UI's** enterprise-grade Design System Documentation Portal — the "docs.nixa-ui.dev" experience.

Scope: **information architecture, UX, visual design, and content strategy only.** No new components are introduced; every screen documents the existing catalog (11 Foundation · 5 Buttons · 17 Forms · 8 Navigation · 13 Display · 6 Feedback (Alert, Toast/ToastProvider/useToast, Snackbar/SnackbarProvider/useSnackbar, Modal, Dialog, Spinner) · 5 Data (Table, DataTable, List, TreeView, Calendar) + KanbanBoard · 7 Utilities · 2 Hooks · 3 Helpers).

> **Current stack vs. target stack.** The repo today ships React 18, Storybook 8.4, Vite 5, and CSS Modules (`--nixa-*` tokens). The brief targets React 19, Storybook 9+, Next.js 16, Tailwind v4, and Framer Motion. This proposal is written against the **target** stack, and [`12-folder-structure-scalability.md`](./12-folder-structure-scalability.md) includes the incremental migration path so nothing here requires a rewrite to start adopting.

## Reading order

| # | Document | Covers |
|---|---|---|
| 1 | [Information Architecture](./01-information-architecture.md) | Full sidebar tree, navigation flow, URL scheme |
| 2 | [Homepage Dashboard](./02-homepage-dashboard.md) | Landing page replacing the default Storybook splash |
| 3 | [Sidebar & Header](./03-navigation-sidebar-header.md) | Global chrome: sidebar, top nav, command menu trigger |
| 4 | [Component Documentation Layout](./04-component-doc-layout.md) | The anatomy of every component page |
| 5 | [MDX Templates](./05-mdx-templates.md) | Reusable MDX blocks + doc blocks reference |
| 6 | [Search Experience](./06-search-experience.md) | ⌘K command palette spec |
| 7 | [Design Tokens & Theming](./07-design-tokens-theming.md) | Token architecture, CSS vars, Tailwind bridge |
| 8 | [Accessibility](./08-accessibility.md) | WCAG AA program, per-page a11y content |
| 9 | [Responsive Design](./09-responsive-design.md) | Desktop / tablet / mobile behavior |
| 10 | [Visual Design System](./10-visual-design-system.md) | Color, type scale, spacing, radius, shadow, icons, motion |
| 11 | [Storybook Theme Customization](./11-storybook-customization.md) | Concrete `manager.ts` / `theme.ts` implementation |
| 12 | [Folder Structure & Scalability](./12-folder-structure-scalability.md) | Repo layout, migration path, "Premium" tier strategy |
| 13 | [Best Practices & UX Principles](./13-best-practices-ux.md) | Do/Don't rules the whole team follows |

## Ready-to-use artifacts

- [`.storybook/theme.ts`](../../.storybook/theme.ts) — brand theme for Storybook's manager UI (light + dark)
- [`.storybook/manager.ts`](../../.storybook/manager.ts) — wires the theme + sidebar behavior into Storybook
- [`templates/Component.mdx`](./templates/Component.mdx) — the canonical MDX template every component doc extends
- [`templates/Pattern.mdx`](./templates/Pattern.mdx) — the canonical MDX template for the Patterns section

## One-paragraph vision

Nixa UI's docs should read like **Radix's precision**, feel like **Linear's motion and density**, sell like **Stripe's homepage**, and navigate like **Vercel's docs** — a fast, keyboard-first, dark-mode-native portal where any engineer can go from "what's the prop for X" to a working snippet in under 10 seconds, and any stakeholder can land on the homepage and understand the library's maturity in under 30.
