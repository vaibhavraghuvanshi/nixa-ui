# nixa-ui

## 0.3.1

### Patch Changes

- 523d2e8: The README lists the landing page components and explains what happens with a pale brand colour. The components have not changed.

## 0.3.0

### Minor Changes

- 48a7311: New `DateRangePicker`, for a first and last day in one field. It previews the range as you move, works with the keyboard and keeps ranges clear of unavailable days. Set `allowDisabledInRange` to let time off run over a weekend.

  Any brand colour is now readable. Links, soft buttons and the focus ring use a darker shade of a pale brand, and a lighter one of a deep brand in dark mode. The new `--nixa-color-primary-strong` holds that shade.

  Text on the primary colour now turns black or white, whichever is easier to read, so a light brand colour no longer needs `--nixa-color-primary-fg`. A text colour you set yourself still wins. Two things can look different: mid-tone colours such as `#f97316` that had white text now get black, and under dark text the hover shade gets lighter, not darker.

## 0.2.0

### Minor Changes

- fe83f7a: Seventeen components for landing pages, in a new Marketing section.

  - Text: `TextReveal`, `Typewriter`, `FlipWords` and `TextHighlight`
  - Cards: `BentoGrid`, `TiltCard`, `PinCard` and `HoverCardGrid`
  - Backgrounds: `Spotlight`, `Sparkles`, `LampBackground`, `BeamsBackground`, `AuroraBackground`, `Meteors`, `WavesBackground` and `PatternBackground`
  - `GradientBorder`, for cards and buttons

  They respect reduced motion, rest while off screen, and have a pause button when they go on for long.

  New import `nixa-ui/server`, with `getThemeScript`, `cn`, `spaceVar` and `tokens` for server components. In Next.js you no longer need a client file for the theme script.

  New hooks `useInView` and `useReducedMotion`.

## 0.1.3

### Patch Changes

- d7a5e43: Set `--nixa-color-primary` and everything else in your brand colour follows: hover shades, soft buttons, badges, links, borders and the focus ring. Before, those stayed indigo. Shades you set yourself still win. The default indigo shades move by a few RGB steps.

## 0.1.2

### Patch Changes

- d58108f: Every prop now has a description, so your editor explains it as you type.
- A `Table` or `KanbanBoard` that scrolls can be reached with the keyboard as soon as it appears, not a moment later.

## 0.1.1

### Patch Changes

- The README and npm page link to the website and docs at [nixa-ui.vercel.app](https://nixa-ui.vercel.app). The components have not changed.

## 0.1.0

### Minor Changes

First full release.

- 87 components, 15 of them new: ButtonGroup, CodeBlock, CommandPalette, CopyButton, DatePicker, FormField, Kbd, Popover, Rating, SegmentedControl, Slider, StatCard, Stepper, ThemeProvider and VisuallyHidden.
- New design tokens with full dark mode. `--mcl-*` is now `--nixa-*`; import `legacy.css` to keep reading the old names.
- Keyboard support, focus handling and screen reader announcements across menus, dialogs, tables, trees, calendars and boards.
- CSS class names now survive the package build. Before, published components had no styles.
- Apps only ship the components they import. React 19 is supported.

- Missing lists, invalid dates and unknown locales no longer crash the page.
- `javascript:` links are dropped, and `ErrorBoundary` hides error messages unless you pass `showDetails`.

See "Migrating" in the docs for what to change.
