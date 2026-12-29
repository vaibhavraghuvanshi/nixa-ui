import type { ReactNode } from 'react';

export interface PortalProps {
  children: ReactNode;
  /** Element to render into. Defaults to the body. */
  container?: HTMLElement | null;
}
