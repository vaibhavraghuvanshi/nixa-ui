import type { Decorator, Preview } from '@storybook/react-vite';
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import '../src/tokens/tokens.css';
import './preview.css';
import { DocsContainer } from './DocsContainer';
import { ComponentPage } from '../src/docs/blocks';
import { darkTheme, lightTheme } from './theme';
import { applyThemeAttribute, DEFAULT_THEME, isNixaTheme, resolveInitialTheme } from './themeSync';

/* Resolved once at module load: the URL wins, then the last explicit choice,
   then the dark default. Seeding the global from this keeps the manager chrome,
   the canvas, and docs pages on the same theme across reloads. */
const initialTheme = resolveInitialTheme();

// Applied before the first render so the canvas never paints the wrong theme
applyThemeAttribute(initialTheme);

/** Mirrors the token themes onto the preview iframe so components resolve
 *  `[data-theme]` exactly as they would in a consuming app. */
const withTheme: Decorator = (Story, context) => {
  const theme = isNixaTheme(context.globals.theme) ? context.globals.theme : DEFAULT_THEME;
  applyThemeAttribute(theme);
  return Story();
};

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Nixa UI color theme',
      defaultValue: initialTheme,
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: [
          { value: 'light', icon: 'sun', title: 'Light' },
          { value: 'dark', icon: 'moon', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [withTheme],
  parameters: {
    controls: {
      expanded: true,
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    /* Surfaces follow [data-theme]; the backgrounds addon would fight it */
    backgrounds: { disabled: true },
    layout: 'centered',
    docs: {
      container: DocsContainer,
      page: ComponentPage,
      toc: { headingSelector: 'h2, h3', title: 'On this page' },
    },
  },
};

export { lightTheme, darkTheme };
export default preview;
