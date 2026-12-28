import type { CSSProperties, MutableRefObject, Ref, RefCallback } from 'react';
import { useMemo } from 'react';

/** Points several refs at the same node. */
export function mergeRefs<T>(...refs: Array<Ref<T> | undefined>): RefCallback<T> {
  // In React 19 a callback ref may return a cleanup, and then never expects `null`
  const cleanups = new Map<Ref<T>, () => void>();
  return (node) => {
    refs.forEach((ref) => {
      if (typeof ref === 'function') {
        const cleanup = cleanups.get(ref);
        if (node === null && cleanup) {
          cleanups.delete(ref);
          cleanup();
          return;
        }
        const result = ref(node) as unknown;
        if (typeof result === 'function') cleanups.set(ref, result as () => void);
      } else if (ref) (ref as MutableRefObject<T | null>).current = node;
    });
  };
}

/** Stable version of `mergeRefs` for use during render. */
export function useMergedRefs<T>(a?: Ref<T>, b?: Ref<T>, c?: Ref<T>): RefCallback<T> {
  return useMemo(() => mergeRefs(a, b, c), [a, b, c]);
}

/**
 * Runs the consumer's handler first, then the component's own, unless the
 * consumer called `preventDefault()` to opt out of the built-in behaviour.
 */
export function composeHandlers<E extends { defaultPrevented: boolean }>(
  theirs: ((event: E) => void) | undefined,
  ours: (event: E) => void,
): (event: E) => void {
  return (event) => {
    theirs?.(event);
    if (!event.defaultPrevented) ours(event);
  };
}

/**
 * Merges inline styles, skipping `undefined` so an unset style prop never
 * erases a value the consumer passed through `style`.
 */
export function mergeStyles(
  ...styles: Array<Record<string, unknown> | CSSProperties | undefined>
): CSSProperties | undefined {
  const merged: Record<string, unknown> = {};
  styles.forEach((style) => {
    if (!style) return;
    Object.entries(style).forEach(([key, value]) => {
      if (value !== undefined) merged[key] = value;
    });
  });
  return Object.keys(merged).length > 0 ? (merged as CSSProperties) : undefined;
}

/** Joins ids for `aria-describedby` and friends. */
export function joinIds(...ids: Array<string | false | null | undefined>): string | undefined {
  return ids.filter(Boolean).join(' ') || undefined;
}
