import { useMediaQuery } from './useMediaQuery';

/** Whether the system asks for less motion. `false` on the server. */
export function useReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}
