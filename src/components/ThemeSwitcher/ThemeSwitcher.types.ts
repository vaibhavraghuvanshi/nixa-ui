import type { Theme, ThemePreference } from '../../hooks/useTheme';

export type { Theme };

export type ThemeSwitcherVariant = 'button' | 'switch' | 'segmented';

export interface ThemeSwitcherProps {
  /** Controlled theme. Leave it out inside a `ThemeProvider`. */
  theme?: ThemePreference;
  defaultTheme?: ThemePreference;
  /** Called with the resolved theme. */
  onThemeChange?: (theme: Theme) => void;
  /** Remember the choice in localStorage. */
  persist?: boolean;
  storageKey?: string;
  /** An icon button, a switch, or light / dark / system side by side. */
  variant?: ThemeSwitcherVariant;
  className?: string;
  'aria-label'?: string;
}
