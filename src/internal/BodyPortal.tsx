import type { ReactNode, ReactPortal } from 'react';
import { createPortal } from 'react-dom';

/**
 * Portals synchronously, so refs inside are set before layout effects run and
 * floating content is measured before first paint. Renders nothing on a server.
 */
export function BodyPortal({
  children,
  container,
}: {
  children: ReactNode;
  container?: HTMLElement | null;
}): ReactPortal | null {
  if (typeof document === 'undefined') return null;
  return createPortal(children, container ?? document.body);
}
