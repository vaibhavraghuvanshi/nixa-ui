import type { ErrorInfo, ReactNode } from 'react';

export type ErrorBoundaryFallback = ReactNode | ((error: Error, reset: () => void) => ReactNode);

export interface ErrorBoundaryProps {
  children: ReactNode;
  /** What to show instead. `null` shows nothing. */
  fallback?: ErrorBoundaryFallback;
  /** Show the error's own message in the default fallback. It can reveal internals, so keep it to development. */
  showDetails?: boolean;
  /** Try again when any of these change, such as the route. */
  resetKeys?: ReadonlyArray<unknown>;
  /** Report the error to your logging service. */
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
  /** Called when someone tries again. */
  onReset?: () => void;
}

export interface ErrorBoundaryState {
  error: Error | null;
}
