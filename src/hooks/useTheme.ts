import { useCallback, useContext, useEffect, useState, useSyncExternalStore } from 'react';
import { useEvent } from '../internal/useEvent';
import { ThemeContext } from './ThemeContext';
import {
  DEFAULT_THEME_STORAGE_KEY,
  getThemeScript,
  type Theme,
  type ThemePreference,
} from './themeScript';
import { useMediaQuery } from './useMediaQuery';

export { DEFAULT_THEME_STORAGE_KEY, getThemeScript };
export type { Theme, ThemePreference };

export function applyTheme(theme: Theme): void {
  if (typeof document === 'undefined') return;
  if (theme === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
  else document.documentElement.removeAttribute('data-theme');
}

function readStorage(storageKey: string): string | null {
  try {
    return localStorage.getItem(storageKey);
  } catch {
    // No storage on the server, or blocked by the browser
    return null;
  }
}

export function readStoredTheme(storageKey: string): Theme | null {
  const stored = readStorage(storageKey);
  return stored === 'light' || stored === 'dark' ? stored : null;
}

export function readStoredPreference(storageKey: string): ThemePreference | null {
  return readStorage(storageKey) === 'system' ? 'system' : readStoredTheme(storageKey);
}

export interface UseThemeOptions {
  /** Controlled theme. */
  theme?: ThemePreference;
  /** Theme before anyone chooses one. */
  defaultTheme?: ThemePreference;
  /** Called with the resolved theme. */
  onThemeChange?: (theme: Theme) => void;
  /** Remember the choice in localStorage. */
  persist?: boolean;
  /** Name of the localStorage entry. */
  storageKey?: string;
}

export interface UseThemeReturn {
  /** The theme on screen: always `light` or `dark`. */
  theme: Theme;
  /** What was chosen, which may be `system`. */
  preference: ThemePreference;
  setTheme: (theme: ThemePreference) => void;
  toggleTheme: () => void;
}

/** Theme state without the context lookup. Backs both `useTheme` and `ThemeProvider`. */
export function useThemeState(options: UseThemeOptions, enabled = true): UseThemeReturn {
  const {
    theme: controlled,
    defaultTheme = 'light',
    onThemeChange,
    persist = false,
    storageKey = DEFAULT_THEME_STORAGE_KEY,
  } = options;

  const [chosen, setChosen] = useState<ThemePreference | null>(null);
  const subscribe = useCallback(
    (onChange: () => void) => {
      const onStorage = (event: StorageEvent) => {
        if (event.key !== storageKey) return;
        // Changed in another tab, so follow it
        setChosen(null);
        onChange();
      };
      window.addEventListener('storage', onStorage);
      return () => window.removeEventListener('storage', onStorage);
    },
    [storageKey],
  );
  // Null while hydrating, so the first render matches the server's markup
  const stored = useSyncExternalStore(
    subscribe,
    () => (persist ? readStoredPreference(storageKey) : null),
    () => null,
  );
  const internal = chosen ?? stored ?? defaultTheme;
  const systemDark = useMediaQuery('(prefers-color-scheme: dark)');
  const preference = controlled ?? internal;
  const theme: Theme = preference === 'system' ? (systemDark ? 'dark' : 'light') : preference;

  const emit = useEvent(onThemeChange);
  const isControlled = controlled !== undefined;

  const setTheme = useCallback(
    (next: ThemePreference) => {
      if (!isControlled) setChosen(next);
      if (persist) {
        try {
          localStorage.setItem(storageKey, next);
        } catch {
          // Storage blocked: the choice still applies for this visit
        }
      }
      emit(next === 'system' ? (systemDark ? 'dark' : 'light') : next);
    },
    [isControlled, persist, storageKey, emit, systemDark],
  );

  const toggleTheme = useCallback(
    () => setTheme(theme === 'dark' ? 'light' : 'dark'),
    [setTheme, theme],
  );

  useEffect(() => {
    if (enabled) applyTheme(theme);
  }, [enabled, theme]);

  return { theme, preference, setTheme, toggleTheme };
}

/**
 * Reads and changes the theme. Inside a `ThemeProvider` it shares the
 * provider's state; passing `theme` or having no provider makes it standalone.
 */
export function useTheme(options: UseThemeOptions = {}): UseThemeReturn {
  const context = useContext(ThemeContext);
  const shared = options.theme === undefined ? context : null;
  const own = useThemeState(options, !shared);
  const { onThemeChange } = options;

  const setShared = useCallback(
    (next: ThemePreference) => {
      shared?.setTheme(next);
      if (next !== 'system') onThemeChange?.(next);
    },
    [shared, onThemeChange],
  );
  const toggleShared = useCallback(
    () => setShared(shared?.theme === 'dark' ? 'light' : 'dark'),
    [setShared, shared],
  );

  return shared ? { ...shared, setTheme: setShared, toggleTheme: toggleShared } : own;
}
