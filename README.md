# Nixa UI

Accessible React components in TypeScript. Theme them with CSS variables and ship only what you import, with no runtime dependencies.

- **87 components**, from buttons and fields to data tables, date pickers and a command palette
- **Light and dark themes**, following the operating system or the person's choice
- **Keyboard and screen reader support** built to WCAG 2.1 AA
- **Small**: a lone `Button` is about 1.3 KB of JavaScript, gzipped. The stylesheet is about 22 KB for everything
- Works with React 18 and 19, server rendering, plain CSS and Tailwind

## Install

```bash
npm install @my-org/nixa-ui
```

## Use

Import the stylesheet once, where your app starts, then use the components.

```tsx
import { Button, Input, Stack, ThemeProvider } from '@my-org/nixa-ui';
import '@my-org/nixa-ui/styles.css';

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

## Make it yours

Every colour, radius and shadow is a CSS variable.

```css
:root {
  --nixa-color-primary: #0f766e;
  --nixa-color-primary-hover: #115e59;
  --nixa-color-primary-active: #134e4a;
}

[data-theme='dark'] {
  --nixa-color-primary: #2dd4bf;
  --nixa-color-primary-hover: #5eead4;
  --nixa-color-primary-active: #99f6e4;
  --nixa-color-primary-fg: #042f2e;
}
```

## Docs

```bash
npm install
npm run storybook
```

Every component has live examples, a props table and its keyboard shortcuts. There are guides for theming, forms, server rendering and Tailwind.

## Develop

| Command                                | What it does                             |
| -------------------------------------- | ---------------------------------------- |
| `npm run storybook`                    | Runs the docs on port 6006               |
| `npm test`                             | Runs the tests                           |
| `npm run typecheck` and `npm run lint` | Checks types and code style              |
| `npm run build`                        | Builds the package and checks the result |
| `npm run changeset`                    | Describes a change for the changelog     |

## License

MIT
