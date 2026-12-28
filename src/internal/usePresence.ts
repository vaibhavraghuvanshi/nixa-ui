import { useRef, useState, type MutableRefObject } from 'react';
import { useIsomorphicLayoutEffect } from './useIsomorphicLayoutEffect';

export interface Presence<T extends HTMLElement> {
  /** Whether the element should be in the tree (open, or animating out). */
  present: boolean;
  /** Goes on `data-state`, which drives the enter and exit keyframes. */
  state: 'open' | 'closed';
  /** Attach to the animated element. */
  ref: MutableRefObject<T | null>;
}

/** Longest an exit may hold an element, in case its animation never settles. */
const EXIT_LIMIT = 600;

/**
 * Keeps an element mounted until its exit animation ends. The CSS owns timing:
 * with no running animation (reduced motion, jsdom) it unmounts immediately.
 */
export function usePresence<T extends HTMLElement = HTMLElement>(open: boolean): Presence<T> {
  const [mounted, setMounted] = useState(open);
  const ref = useRef<T | null>(null);

  if (open && !mounted) setMounted(true);

  useIsomorphicLayoutEffect(() => {
    if (open || !mounted) return;

    const running = (ref.current?.getAnimations?.({ subtree: true }) ?? []).filter(
      (animation) =>
        Number.isFinite(Number(animation.effect?.getComputedTiming().endTime ?? 0)) &&
        animation.playState !== 'finished',
    );
    if (running.length === 0) {
      setMounted(false);
      return;
    }

    let cancelled = false;
    const finish = () => {
      if (!cancelled) setMounted(false);
    };
    const timer = setTimeout(finish, EXIT_LIMIT);
    void Promise.allSettled(running.map((animation) => animation.finished)).then(finish);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [open, mounted]);

  return { present: open || mounted, state: open ? 'open' : 'closed', ref };
}
