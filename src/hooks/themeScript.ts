/** Kept apart from the hooks, so server components can call it. */
export type Theme = 'light' | 'dark';
/** What the user picked. `system` follows the operating system. */
export type ThemePreference = Theme | 'system';

export const DEFAULT_THEME_STORAGE_KEY = 'nixa-ui-theme';

/**
 * Inline script for the document `<head>` that applies the saved theme before
 * first paint, so server-rendered pages don't flash the wrong one.
 */
export function getThemeScript({
  storageKey = DEFAULT_THEME_STORAGE_KEY,
  defaultTheme = 'system',
}: { storageKey?: string; defaultTheme?: ThemePreference } = {}): string {
  const literal = (value: string) => JSON.stringify(value).replace(/</g, '\\u003c');
  return `(function(){var t;try{t=localStorage.getItem(${literal(storageKey)})}catch(e){}if(t!=="light"&&t!=="dark"&&t!=="system")t=${literal(defaultTheme)};if(t==="system")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";if(t==="dark")document.documentElement.setAttribute("data-theme","dark")})()`;
}
