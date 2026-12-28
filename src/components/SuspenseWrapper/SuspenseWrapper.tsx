import { Suspense } from 'react';
import { Spinner } from '../Spinner';
import type { SuspenseWrapperProps } from './SuspenseWrapper.types';
import styles from './SuspenseWrapper.module.css';

/** `Suspense` with a loading state that matches the library. */
export function SuspenseWrapper({
  fallback,
  minHeight = '6rem',
  children,
  className,
}: SuspenseWrapperProps) {
  return (
    <Suspense
      fallback={
        fallback ?? (
          <div className={styles.fallback} style={{ minHeight }}>
            <Spinner color="secondary" />
          </div>
        )
      }
    >
      <div className={className}>{children}</div>
    </Suspense>
  );
}

SuspenseWrapper.displayName = 'SuspenseWrapper';

export type { SuspenseWrapperProps } from './SuspenseWrapper.types';
