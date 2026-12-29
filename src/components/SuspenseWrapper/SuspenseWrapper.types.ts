import type { CSSProperties, ReactNode } from 'react';

export interface SuspenseWrapperProps {
  /** Replaces the default spinner. A `Skeleton` in the content's shape is best. */
  fallback?: ReactNode;
  /** Space the default spinner reserves, so the page doesn't jump. */
  minHeight?: CSSProperties['minHeight'];
  children: ReactNode;
  /** Extra classes for the outermost element. */
  className?: string;
}
