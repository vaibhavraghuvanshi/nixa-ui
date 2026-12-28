# 8. Accessibility Documentation & Program

## 8.1 `foundations/accessibility` page (program-level)

1. **Our commitment** — WCAG 2.1 AA baseline for all components, AAA where free (e.g. contrast on critical text).
2. **How we test** — automated (`@storybook/addon-a11y` / axe-core on every story, run in CI, zero violations gate), manual (keyboard-only pass, screen reader pass with NVDA/VoiceOver on a representative sample each release), and a component-level audit table (below).
3. **Conformance table** — every one of the 72 components with a status pill (`AA`, `AA (partial)`, `Needs review`), linking to its Accessibility tab. This is the single source of truth surfaced as the "Accessibility Score" badge on each component hero.
4. **Global keyboard map** — site-wide shortcuts (⌘K, `/` for sidebar search, `Esc` to close overlays) documented once so component pages only document *component-specific* keys.
5. **Color & contrast** — the token contrast matrix (every semantic color pair against `surface`/`surface-muted`, both themes), flags anything below 4.5:1 for text / 3:1 for UI components.
6. **Motion & `prefers-reduced-motion`** — states that every Framer Motion animation in both the library and the docs site itself checks `useReducedMotion()` and falls back to instant/opacity-only transitions.
7. **Focus management philosophy** — visible focus rings everywhere (never `outline: none` without a replacement), roving tabindex for composite widgets (Tabs, Menu, RadioGroup, TreeView), focus trap + restore for overlays (Modal, Dialog, Drawer, the command palette).
8. **Reporting** — a "Report an accessibility issue" link (GitHub issue template pre-filled with the `a11y` label) on every page footer.

## 8.2 Per-component Accessibility tab template

Used inside every `Component.mdx`'s Accessibility tab (§4.7):

```mdx
### Role & structure
| Element | Role | Notes |
|---|---|---|
| Trigger | `button` | `aria-haspopup="listbox"`, `aria-expanded` |
| Listbox | `listbox` | `aria-multiselectable` when `multiple` |
| Option | `option` | `aria-selected` |

### Keyboard support
| Key | Action |
|---|---|
| `Enter` / `Space` | Open/close, select focused option |
| `↑` / `↓` | Move active option |
| `Home` / `End` | Jump to first/last option |
| `Esc` | Close, return focus to trigger |
| Type-ahead | Jump to option starting with typed character |

### Focus management
Where focus goes on open, on close, on selection.

### Screen reader behavior
What's announced (label, value, state changes) and via which live region if async.

### Color contrast
Table of text/background pairs used with measured ratios, both themes.

### Known limitations
Honest disclosure of any partial support (e.g. "VoiceOver + Safari announces option count inconsistently — tracked in #123").
```

## 8.3 `patterns/accessibility` page

Cross-cutting guidance that doesn't belong to a single component: landmark structure for a full page (`<nav>`, `<main>`, `<aside>`), skip-to-content link, form-wide error summary pattern, live-region strategy for Toast/Snackbar, and a checklist consumers can run against their own app when composing Nixa components.

## 8.4 Docs-site self-accessibility

The documentation portal itself is held to the same bar:
- Skip link to main content.
- Sidebar/header both fully keyboard-navigable (§3).
- Command palette meets combobox/listbox ARIA pattern (§6.6).
- Code blocks are readable at 200% zoom without horizontal scroll trapping keyboard focus (scrollable regions get `tabindex="0"` + labelled).
- All interactive docs widgets (theme toggle, controls, tabs) are real semantic elements, not `div`s with click handlers.
