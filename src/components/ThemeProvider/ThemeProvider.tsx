import type { ReactNode } from 'react';
import { ThemeContext } from '../../hooks/ThemeContext';
import { useThemeState, type UseThemeOptions } from '../../hooks/useTheme';

export interface ThemeProviderProps extends UseThemeOptions {
  children: ReactNode;
}

/**
 * One theme for the whole app, readable anywhere with `useTheme`. Follows the
 * operating system until the user chooses, and remembers that choice.
 */
export function ThemeProvider({
  children,
  defaultTheme = 'system',
  persist = true,
  ...options
}: ThemeProviderProps) {
  const state = useThemeState({ defaultTheme, persist, ...options });
  return <ThemeContext.Provider value={state}>{children}</ThemeContext.Provider>;
}

ThemeProvider.displayName = 'ThemeProvider';
