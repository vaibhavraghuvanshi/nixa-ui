import { forwardRef } from 'react';
import { cn } from '../../utils/cn';
import type { SpinnerProps } from './Spinner.types';
import styles from './Spinner.module.css';

export const Spinner = forwardRef<HTMLSpanElement, SpinnerProps>(
  (
    { size = 'md', label = 'Loading', labelVisible = false, color = 'primary', className, ...rest },
    ref,
  ) => (
    <span ref={ref} role="status" aria-live="polite" className={className} {...rest}>
      <span className={cn(styles.spinner, styles[size], styles[color])} aria-hidden="true" />
      {labelVisible ? (
        <span className={styles.label}>{label}</span>
      ) : (
        <span className={styles.srOnly}>{label}</span>
      )}
    </span>
  ),
);

Spinner.displayName = 'Spinner';

export type { SpinnerProps, SpinnerSize, SpinnerColor } from './Spinner.types';
