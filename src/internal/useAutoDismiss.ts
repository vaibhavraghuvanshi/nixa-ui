import { useEffect, useRef, useState, type FocusEvent } from 'react';

/**
 * Countdown that pauses while the pointer or focus is on the message, so people
 * have time to read it and reach its actions. Spread the result on the element.
 */
export function useAutoDismiss({
  enabled,
  duration,
  onDismiss,
}: {
  enabled: boolean;
  duration: number;
  onDismiss: () => void;
}) {
  const [paused, setPaused] = useState(false);
  const remaining = useRef(duration);

  useEffect(() => {
    remaining.current = duration;
  }, [duration, enabled]);

  useEffect(() => {
    if (!enabled || paused || duration <= 0) return;
    const startedAt = Date.now();
    const timer = window.setTimeout(onDismiss, remaining.current);
    return () => {
      window.clearTimeout(timer);
      // Leave at least a second after a pause, so it doesn't vanish on the way out
      remaining.current = Math.max(1000, remaining.current - (Date.now() - startedAt));
    };
  }, [enabled, paused, duration, onDismiss]);

  return {
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: (event: FocusEvent<HTMLElement>) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
    },
  };
}
