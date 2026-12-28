import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Alert } from '../Alert';
import { Button } from '../Button';
import type {
  ErrorBoundaryFallback,
  ErrorBoundaryProps,
  ErrorBoundaryState,
} from './ErrorBoundary.types';

/** Anything can be thrown, even `null`, which would otherwise read as "no error". */
function toError(thrown: unknown): Error {
  if (thrown instanceof Error) return thrown;
  // Errors from another frame fail `instanceof`
  if (typeof thrown === 'object' && thrown !== null && 'message' in thrown) return thrown as Error;
  const message = typeof thrown === 'string' ? thrown : 'Unknown error';
  return Object.assign(new Error(message), { cause: thrown });
}

function DefaultFallback({
  error,
  reset,
  showDetails,
}: {
  error: Error;
  reset: () => void;
  showDetails?: boolean;
}) {
  return (
    <Alert
      variant="danger"
      title="Something went wrong"
      actions={
        <Button size="sm" variant="outline" onClick={reset}>
          Try again
        </Button>
      }
    >
      {showDetails ? error.message : 'Try again. If it keeps happening, reload the page.'}
    </Alert>
  );
}

function renderFallback(
  fallback: ErrorBoundaryFallback | undefined,
  error: Error,
  reset: () => void,
  showDetails?: boolean,
): ReactNode {
  if (fallback === undefined) {
    return <DefaultFallback error={error} reset={reset} showDetails={showDetails} />;
  }

  if (typeof fallback === 'function') {
    return fallback(error, reset);
  }

  return fallback;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    return { error: toError(error) };
  }

  componentDidCatch(error: unknown, errorInfo: ErrorInfo): void {
    this.props.onError?.(toError(error), errorInfo);
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps): void {
    const { resetKeys } = this.props;

    if (!resetKeys || !this.state.error) {
      return;
    }

    if (
      prevProps.resetKeys &&
      resetKeys.length === prevProps.resetKeys.length &&
      resetKeys.every((key, index) => Object.is(key, prevProps.resetKeys?.[index]))
    ) {
      return;
    }

    this.reset();
  }

  reset = (): void => {
    this.setState({ error: null });
    this.props.onReset?.();
  };

  render(): ReactNode {
    const { error } = this.state;

    if (error) {
      const { fallback, showDetails } = this.props;
      return renderFallback(fallback, error, this.reset, showDetails);
    }

    return this.props.children;
  }
}

export type {
  ErrorBoundaryProps,
  ErrorBoundaryState,
  ErrorBoundaryFallback,
} from './ErrorBoundary.types';
