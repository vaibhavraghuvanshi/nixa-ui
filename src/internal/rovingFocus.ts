export interface MoveFocusOptions {
  selector: string;
  orientation?: 'horizontal' | 'vertical' | 'both';
  loop?: boolean;
}

/**
 * Arrow/Home/End handling for composite widgets (menus, tabs, toolbars).
 * Moves focus itself and returns the newly focused element, or null when the
 * key isn't a navigation key.
 */
export function moveFocus(
  event: { key: string; preventDefault: () => void },
  root: HTMLElement,
  { selector, orientation = 'vertical', loop = true }: MoveFocusOptions,
): HTMLElement | null {
  const items = Array.from(root.querySelectorAll<HTMLElement>(selector));
  if (items.length === 0) return null;

  const rtl = getComputedStyle(root).direction === 'rtl';
  const next: string[] = [];
  const previous: string[] = [];
  if (orientation !== 'horizontal') {
    next.push('ArrowDown');
    previous.push('ArrowUp');
  }
  if (orientation !== 'vertical') {
    next.push(rtl ? 'ArrowLeft' : 'ArrowRight');
    previous.push(rtl ? 'ArrowRight' : 'ArrowLeft');
  }

  const current = items.indexOf(document.activeElement as HTMLElement);
  let target: number;
  if (next.includes(event.key)) target = current + 1;
  else if (previous.includes(event.key)) target = current < 0 ? items.length - 1 : current - 1;
  else if (event.key === 'Home') target = 0;
  else if (event.key === 'End') target = items.length - 1;
  else return null;

  event.preventDefault();
  target = loop
    ? (target + items.length) % items.length
    : Math.max(0, Math.min(target, items.length - 1));
  items[target].focus();
  return items[target];
}

let typed = '';
let typedAt = 0;

/** Jumps to the next item starting with what was typed, like a native menu. */
export function typeahead(event: { key: string }, root: HTMLElement, selector: string): boolean {
  if (event.key.length !== 1 || event.key === ' ') return false;
  const now = Date.now();
  typed = now - typedAt > 600 ? event.key : typed + event.key;
  typedAt = now;

  const query = typed.toLowerCase();
  const items = Array.from(root.querySelectorAll<HTMLElement>(selector));
  const from = items.indexOf(document.activeElement as HTMLElement) + (query.length === 1 ? 1 : 0);
  const ordered = [...items.slice(Math.max(from, 0)), ...items.slice(0, Math.max(from, 0))];
  const match = ordered.find((item) => item.textContent?.trim().toLowerCase().startsWith(query));
  match?.focus();
  return Boolean(match);
}
