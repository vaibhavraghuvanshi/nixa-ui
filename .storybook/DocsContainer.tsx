import { useEffect, useState, type ComponentProps } from 'react';
import { DocsContainer as BaseDocsContainer } from '@storybook/addon-docs/blocks';
import { addons } from 'storybook/preview-api';
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events';
import { darkTheme, lightTheme } from './theme';
import {
  applyThemeAttribute,
  resolveInitialTheme,
  themeFromGlobals,
  type NixaTheme,
} from './themeSync';

type DocsContainerProps = ComponentProps<typeof BaseDocsContainer>;

/**
 * `parameters.docs.theme` is static, so a docs page cannot react to the theme
 * toolbar on its own. This wrapper subscribes to the globals channel and hands
 * the matching ThemeVars to Storybook's own container, which keeps docs
 * typography, code blocks, and props tables in step with the story canvas.
 */
export function DocsContainer({ context, children }: DocsContainerProps) {
  const [theme, setTheme] = useState<NixaTheme>(resolveInitialTheme);

  useEffect(() => {
    const channel = addons.getChannel();

    const sync = (payload: unknown) => {
      const next = themeFromGlobals(payload);
      if (next) setTheme(next);
    };

    // SET_GLOBALS fires on load, GLOBALS_UPDATED on every toolbar change
    channel.on(SET_GLOBALS, sync);
    channel.on(GLOBALS_UPDATED, sync);

    return () => {
      channel.off(SET_GLOBALS, sync);
      channel.off(GLOBALS_UPDATED, sync);
    };
  }, []);

  useEffect(() => {
    applyThemeAttribute(theme);
  }, [theme]);

  return (
    <BaseDocsContainer context={context} theme={theme === 'light' ? lightTheme : darkTheme}>
      {children}
    </BaseDocsContainer>
  );
}
