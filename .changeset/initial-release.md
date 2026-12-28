---
'@my-org/nixa-ui': minor
---

First full release.

- 87 components, 15 of them new: ButtonGroup, CodeBlock, CommandPalette, CopyButton, DatePicker, FormField, Kbd, Popover, Rating, SegmentedControl, Slider, StatCard, Stepper, ThemeProvider and VisuallyHidden.
- New design tokens with full dark mode. `--mcl-*` is now `--nixa-*`; import `legacy.css` to keep reading the old names.
- Keyboard support, focus handling and screen reader announcements across menus, dialogs, tables, trees, calendars and boards.
- CSS class names now survive the package build. Before, published components had no styles.
- Apps only ship the components they import. React 19 is supported.

- Missing lists, invalid dates and unknown locales no longer crash the page.
- `javascript:` links are dropped, and `ErrorBoundary` hides error messages unless you pass `showDetails`.

See "Migrating" in the docs for what to change.
