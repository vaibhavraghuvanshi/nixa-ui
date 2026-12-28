import { useEffect } from 'react';
import { useEvent } from '../internal/useEvent';

export interface UseHotkeyOptions {
  enabled?: boolean;
  /** Also fire while the user is typing in a field. Defaults to true for combos with a modifier. */
  allowInInputs?: boolean;
}

function isTyping(target: EventTarget | null) {
  const element = target as HTMLElement | null;
  return Boolean(element?.closest?.('input, textarea, select, [contenteditable="true"]'));
}

/**
 * Listens for a shortcut such as `mod+k`, `shift+?` or `/`.
 * `mod` is Command on Apple platforms and Control elsewhere.
 */
export function useHotkey(
  combo: string,
  handler: (event: KeyboardEvent) => void,
  { enabled = true, allowInInputs }: UseHotkeyOptions = {},
): void {
  const onMatch = useEvent(handler);

  useEffect(() => {
    if (!enabled) return;
    const parts = combo.toLowerCase().split('+');
    const key = parts[parts.length - 1];
    const wants = (name: string) => parts.slice(0, -1).includes(name);
    const apple = /mac|iphone|ipad/i.test(navigator.platform);
    const hasModifier = wants('mod') || wants('ctrl') || wants('meta') || wants('alt');

    const onKeyDown = (event: KeyboardEvent) => {
      const ctrl = wants('ctrl') || (wants('mod') && !apple);
      const meta = wants('meta') || (wants('mod') && apple);
      if (event.key?.toLowerCase() !== key) return;
      if (event.ctrlKey !== ctrl || event.metaKey !== meta || event.altKey !== wants('alt')) return;
      // Symbols such as `?` already imply Shift, so only check it for letters and named keys
      if ((wants('shift') || /^[a-z]/.test(key)) && event.shiftKey !== wants('shift')) return;
      if (!(allowInInputs ?? hasModifier) && isTyping(event.target)) return;
      onMatch(event);
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [combo, enabled, allowInInputs, onMatch]);
}
