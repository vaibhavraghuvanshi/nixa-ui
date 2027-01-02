# Nixa UI

Accessible React components in TypeScript. Theme them with CSS variables and ship only what you import, with no runtime dependencies.

**[Try it live](https://www.nixa-ui.com)** or **[read the docs](https://www.nixa-ui.com/docs/)**.

- **105 components**, from buttons and fields to data tables, date pickers and animated landing page sections
- **Light and dark themes**, following the operating system or the person's choice
- **Keyboard and screen reader support** built to WCAG 2.1 AA
- **Small**: a lone `Button` is about 1.3 KB of JavaScript, gzipped. The stylesheet is about 22 KB for everything
- Works with React 18 and 19, server rendering, plain CSS and Tailwind

## Install

```bash
npm install nixa-ui
```

## Use

Import the stylesheet once, where your app starts, then use the components.

```tsx
import { Button, Input, Stack, ThemeProvider } from 'nixa-ui';
import 'nixa-ui/styles.css';

export function App() {
  return (
    <ThemeProvider>
      <Stack gap={4}>
        <Input label="Email" type="email" hint="We only use it to sign you in" />
        <Button variant="primary">Create account</Button>
      </Stack>
    </ThemeProvider>
  );
}
```

It works the same in plain JavaScript.

### Next.js and other server frameworks

The components are already marked as client components, so you can render them from a server component. To avoid a flash of the wrong theme, add `getThemeScript()` to the page's `<head>`:

```tsx
import { getThemeScript } from 'nixa-ui/server';

<script dangerouslySetInnerHTML={{ __html: getThemeScript() }} />;
```

Add `suppressHydrationWarning` to your `<html>` element, because the script sets the theme before React loads.

A server component can render components but not call functions from `nixa-ui`. Import helpers such as `getThemeScript` and `cn` from `nixa-ui/server` there.

### What you can import

| Import                     | What it gives you                                                        |
| -------------------------- | ------------------------------------------------------------------------ |
| `nixa-ui`                  | Components, hooks and helpers                                            |
| `nixa-ui/styles.css`       | Tokens and component styles                                              |
| `nixa-ui/styles.layer.css` | The same styles inside `@layer nixa`, so any unlayered CSS of yours wins |
| `nixa-ui/tokens`           | Token references for CSS-in-JS, safe in server components                |
| `nixa-ui/server`           | Helpers that server components can call, such as `getThemeScript`        |

## Components

| Category   | Components                                                                                                                                                                                                                                                                                                      |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Foundation | `Box`, `Flex`, `Grid`, `Stack`, `Spacer`, `Divider`, `Container`, `Text`, `Heading`, `Link`, `Icon`                                                                                                                                                                                                             |
| Buttons    | `Button`, `IconButton`, `ToggleButton`, `LoadingButton`, `LinkButton`, `ButtonGroup`, `CopyButton`                                                                                                                                                                                                              |
| Forms      | `Input`, `PasswordInput`, `EmailInput`, `NumberInput`, `SearchInput`, `Textarea`, `Checkbox`, `Radio`, `Switch`, `Select`, `MultiSelect`, `Autocomplete`, `SegmentedControl`, `DatePicker`, `DateRangePicker`, `Slider`, `Rating`, `OTPInput`, `FileUpload`, `FormField`, `Label`, `HelperText`, `ErrorMessage` |
| Navigation | `Navbar`, `Sidebar`, `Breadcrumb`, `Tabs`, `Pagination`, `Menu`, `Dropdown`, `Drawer`, `Stepper`, `CommandPalette`                                                                                                                                                                                              |
| Display    | `Card`, `StatCard`, `Avatar`, `Badge`, `Chip`, `Tag`, `Tooltip`, `Popover`, `Accordion`, `Collapse`, `ProgressBar`, `CircularProgress`, `Skeleton`, `EmptyState`, `Timeline`, `Kbd`, `CodeBlock`                                                                                                                |
| Feedback   | `Alert`, `Toast`, `Snackbar`, `Modal`, `Dialog`, `Spinner`                                                                                                                                                                                                                                                      |
| Data       | `Table`, `List`, `TreeView`, `Calendar`, `KanbanBoard`                                                                                                                                                                                                                                                          |
| Marketing  | `TextReveal`, `Typewriter`, `FlipWords`, `TextHighlight`, `BentoGrid`, `TiltCard`, `PinCard`, `HoverCardGrid`, `Spotlight`, `Sparkles`, `LampBackground`, `BeamsBackground`, `AuroraBackground`, `Meteors`, `WavesBackground`, `PatternBackground`, `GradientBorder`                                            |
| Utilities  | `ThemeProvider`, `ThemeSwitcher`, `LanguageSwitcher`, `ScrollToTop`, `InfiniteScroll`, `ErrorBoundary`, `SuspenseWrapper`, `Portal`, `VisuallyHidden`                                                                                                                                                           |

## Make it yours

Every colour, radius and shadow is a CSS variable. Set the primary colour, and its hover shades, soft fills, links and focus ring follow. Text on it turns black or white, whichever is easier to read.

```css
:root {
  --nixa-color-primary: #0f766e;
}

[data-theme='dark'] {
  --nixa-color-primary: #2dd4bf;
}
```

Pale colours work too: links and soft buttons use a darker shade where yours would be hard to read. Browsers from before mid-2024 can't do that, so if you support them and your colour is light, set `--nixa-color-primary-fg`, `--nixa-color-primary-soft-fg` and `--nixa-color-text-link` yourself.

## Security

- Links drop `javascript:` addresses, and new tabs always get `rel="noopener noreferrer"`. With `asChild` or `as`, check the URL yourself.
- `FileUpload` checks files for convenience only. Check them again on your server.
- `ErrorBoundary` hides the error's message. Pass `showDetails` in development to see it.

## Docs

Read them at [nixa-ui.com/docs](https://www.nixa-ui.com/docs/), or run them from the source repository:

```bash
npm install
npm run site
```

Every component has live examples you can change, a props table, accessibility notes and its keyboard shortcuts. There are guides for theming, forms, server rendering and Tailwind.

## Develop

You need Node 24.

| Command                                | What it does                                                            |
| -------------------------------------- | ----------------------------------------------------------------------- |
| `npm run storybook`                    | Runs the component workshop on port 6006                                |
| `npm run site`                         | Runs the website and docs on port 3000                                  |
| `npm test`                             | Runs the unit tests                                                     |
| `npm run test:storybook`               | Opens every story in Chromium, in both themes, and checks accessibility |
| `npm run typecheck` and `npm run lint` | Checks types and code style                                             |
| `npm run build`                        | Builds the package and checks the result                                |
| `npm run build:site`                   | Builds the website, with Storybook at `/storybook/`                     |
| `npm run check:site`                   | Visits every page of the built website and reports problems             |
| `npm run changeset`                    | Describes a change for the changelog                                    |

The browser checks need Chromium once: `npx playwright install chromium`. `docs/architecture.md` explains how the package, Storybook and the website fit together.

## License

MIT
