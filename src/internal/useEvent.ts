import { useCallback, useRef } from 'react';
import { useIsomorphicLayoutEffect } from './useIsomorphicLayoutEffect';

/** Stable callback identity that always calls the latest function. */
export function useEvent<A extends unknown[], R>(
  handler: ((...args: A) => R) | undefined,
): (...args: A) => R | undefined {
  const ref = useRef(handler);
  useIsomorphicLayoutEffect(() => {
    ref.current = handler;
  });
  return useCallback((...args: A) => ref.current?.(...args), []);
}
