/**
 * Shared theme plumbing for the three Storybook surfaces that each own their
 * own bundle and therefore cannot share React state:
 *
 *   1. manager  — sidebar, toolbar, addon panels (`manager.ts`)
 *   2. preview  — the story canvas iframe (`preview.ts`)
 *   3. docs     — the docs page inside that iframe (`DocsContainer.tsx`)
 *
 * All three resolve the same value from the `theme` global, so this module
 * stays dependency-free: it only reads the URL, `localStorage`, and the DOM.
 */

export type NixaTheme = 'light' | 'dark';

export const THEME_GLOBAL = 'theme';
export const THEME_STORAGE_KEY = 'nixa-ui:storybook-theme';
export const DEFAULT_THEME: NixaTheme = 'dark';

export function isNixaTheme(value: unknown): value is NixaTheme {
  return value === 'light' || value === 'dark';
}

/** Reads `?globals=theme:light` — Storybook's own source of truth on load. */
function readThemeFromLocation(): NixaTheme | undefined {
  if (typeof window === 'undefined') return undefined;

  const globals = new URLSearchParams(window.location.search).get('globals');
  if (!globals) return undefined;

  for (const pair of globals.split(';')) {
    const [key, value] = pair.split(':');
    if (key === THEME_GLOBAL && isNixaTheme(value)) return value;
  }

  return undefined;
}

function readStoredTheme(): NixaTheme | undefined {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isNixaTheme(stored) ? stored : undefined;
  } catch {
    // localStorage throws in private mode / sandboxed iframes
    return undefined;
  }
}

/** Synchronous best guess, used for the first paint to avoid a theme flash. */
export function resolveInitialTheme(): NixaTheme {
  return readThemeFromLocation() ?? readStoredTheme() ?? DEFAULT_THEME;
}

export function storeTheme(theme: NixaTheme): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Non-fatal: the global and URL still carry the value for this session
  }
}

/** Points `tokens.css` at the right theme block for the current document. */
export function applyThemeAttribute(theme: NixaTheme): void {
  if (typeof document === 'undefined') return;

  const root = document.documentElement;
  root.setAttribute('data-theme', theme);
  root.style.colorScheme = theme;
  storeTheme(theme);
}

/** Narrows a globals payload coming off the Storybook channel. */
export function themeFromGlobals(payload: unknown): NixaTheme | undefined {
  const globals = (payload as { globals?: Record<string, unknown> } | undefined)?.globals;
  const theme = globals?.[THEME_GLOBAL];
  return isNixaTheme(theme) ? theme : undefined;
}
