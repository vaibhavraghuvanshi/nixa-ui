# 2. Homepage Dashboard

Replaces Storybook's default splash via a custom `DocsPage`/root story (`Overview/Welcome`) rendered with `layout: 'fullscreen'`, plus a Storybook "manager addon" that redirects `/` to it.

## 2.1 Wireframe (desktop, 1440px canvas)

```
┌───────────────────────────────────────────────────────────────────────────┐
│  Sticky Header  (see 03-navigation-sidebar-header.md)                     │
├───────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│   NIXA UI                                              [v0.1.0] [Beta]    │
│   A premium, accessible React 19 component library.                       │
│                                                                             │
│   [ Get Started → ]  [ ⧉ Copy install ]        ⭐ 1.2k  ⬇ 40k/mo          │
│                                                                             │
│   ┌─ npm install @nixa-ui/react ──────────────────────────────────┐ [Copy] │
│   └────────────────────────────────────────────────────────────────┘      │
│                                                                             │
│   [GitHub]  [NPM]  [Figma]  [Documentation]  [Quick Start]                 │
│                                                                             │
│   ┌───────────────────────── Search / ⌘K bar ───────────────────────────┐ │
│   │  🔍  Search components, props, hooks, tokens…            ⌘K        │ │
│   └────────────────────────────────────────────────────────────────────┘ │
│                                                                             │
│   ── Live theme preview strip (light / dark toggle, animated) ──          │
│                                                                             │
├───────────────────────────────────────────────────────────────────────────┤
│  STATISTICS                                                                │
│  ┌───────────┐ ┌───────────┐ ┌───────────┐ ┌───────────┐ ┌───────────┐   │
│  │    72     │ │    11     │ │    17     │ │     2     │ │     7     │   │
│  │Total Comp.│ │Foundation │ │  Forms    │ │  Hooks    │ │ Utilities │   │
│  └───────────┘ └───────────┘ └───────────┘ └───────────┘ └───────────┘   │
├───────────────────────────────────────────────────────────────────────────┤
│  COMPONENT CATEGORIES (8 cards, icon + count + description + →)           │
│  ┌────────────┐ ┌────────────┐ ┌────────────┐ ┌────────────┐             │
│  │ Foundation │ │  Buttons   │ │   Forms    │ │ Navigation │  ...        │
│  │  11 comps  │ │  5 comps   │ │  17 comps  │ │  8 comps   │             │
│  └────────────┘ └────────────┘ └────────────┘ └────────────┘             │
├───────────────────────────────────────────────────────────────────────────┤
│  ┌── Recent Updates ─────────────┐  ┌── Popular Components ─────────────┐ │
│  │ • DataTable: virtualized rows │  │ 1. Button        ████████████ 92% │ │
│  │ • Select: async options       │  │ 2. Modal         ██████████   81% │ │
│  │ • OTPInput: paste support     │  │ 3. Input         █████████    76% │ │
│  │ (changelog →)                 │  │ 4. Card          ████████     69% │ │
│  └────────────────────────────────┘  │ 5. DataTable     ███████      61% │ │
│                                       └────────────────────────────────┘ │
├───────────────────────────────────────────────────────────────────────────┤
│  ┌── Latest Release ─────────────┐  ┌── Roadmap ─────────────────────────┐ │
│  │ v0.1.0 · Jul 2026             │  │ ◐ Q3 2026  DataTable virtualization│ │
│  │ "Initial public release"      │  │ ○ Q4 2026  RTL support             │ │
│  │ [Release notes →]             │  │ ○ Q1 2027  Premium templates       │ │
│  └────────────────────────────────┘  └────────────────────────────────┘ │
├───────────────────────────────────────────────────────────────────────────┤
│  CONTRIBUTORS  (avatar stack + "and 12 others" + Contribute CTA)          │
├───────────────────────────────────────────────────────────────────────────┤
│  DESIGN TOKENS PREVIEW  (swatches, type ramp, radius, shadow chips)       │
├───────────────────────────────────────────────────────────────────────────┤
│  Footer: license · version · built with · links                          │
└───────────────────────────────────────────────────────────────────────────┘
```

## 2.2 Section specs

### Hero
- **Content:** wordmark, one-line value prop, version badge (pulled from `package.json` at build time via a Vite define), "Beta/Stable" status chip.
- **Primary CTA:** `Get Started →` → `overview/quick-start`.
- **Secondary CTA:** `Copy install command` — a `<CodeBlock copyable>` styled as a terminal chip, defaults to npm, has a segmented control for `npm / pnpm / yarn / bun`.
- **Icon links row:** GitHub, NPM, Figma, Documentation (scrolls to categories), Quick Start. Each is an icon + label pill, 40px tall, `radius-full`.
- **Motion:** hero content fades/slides up 12px on load (Framer Motion `initial={{opacity:0,y:12}}`, staggered children, 300–400ms, respects `prefers-reduced-motion`).

### Theme preview strip
- A horizontally scrollable strip of 4–5 live mini component previews (Button row, Card, Alert, Avatar group) inside a switchable light/dark frame with an animated slider "day → night" toggle. Not just an image — actual rendered components so theme correctness is self-evident.

### Statistics cards
- 5 cards, animated count-up on scroll into view (Framer Motion `useInView` + a `useCountUp` micro-hook).
- Values are **generated, not hand-maintained**: a small Node script (`scripts/generate-stats.ts`) walks `src/components/**` and `src/hooks`, counting story/export files, and writes `overview/_data/stats.json` consumed by the homepage story. This keeps the "72 total components" claim always true.
- Card anatomy: icon, big number, label, subtle sparkline or delta ("+3 this quarter") optional.

### Component Categories grid
- 8 cards (Foundation, Buttons, Forms, Navigation, Display, Feedback, Data, Utilities), each: category icon, name, component count, 1-line description, hover lift + arrow, click → filtered Components index page (not straight to a single component, since these are categories).

### Recent Updates
- Sourced from `CHANGELOG.md` (parsed at build time), shows last 3–5 entries with type badges (`Added`/`Fixed`/`Changed`), links to full changelog.

### Popular Components
- Ranked list with horizontal usage bars. Source: either real analytics (if a docs backend exists) or a static `popularity.json` maintained quarterly. Each row links directly to that component's page.

### Latest Release
- Version, date, headline, "Release notes" link to GitHub Releases tag.

### Roadmap
- Compact status timeline (◐ in progress, ○ planned, ● shipped) linking to `overview/roadmap` for full detail.

### Contributors
- Avatar stack (GitHub API or static list), "Contribute" CTA linking to `overview/contributing`.

### Design Tokens Preview
- Color swatches (primary/secondary/semantic), a 3-line type ramp sample, radius chips, shadow chips — teaser for `foundations/design-tokens`.

### Search Bar / Command Palette entry point
- Full-width input styled like the header search but larger; clicking (or `⌘K`) opens the same command palette described in §6.

## 2.3 Layout & spacing
- Max content width `1280px` (`--nixa-container-xl` equivalent), centered, `px-6` mobile → `px-10` desktop.
- Vertical rhythm: sections separated by `space-16`/`space-24`, each section internally on the 8pt grid.
- All cards: `radius-xl` (12–16px), `shadow-sm` at rest, `shadow-md` + 2px lift on hover, 150–200ms ease-out transition.
