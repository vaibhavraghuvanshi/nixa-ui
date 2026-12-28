import type { ForwardedRef, HTMLAttributes } from 'react';
import { forwardRef } from 'react';
import { cn } from '../../utils/cn';
import type { DividerProps } from './Divider.types';
import styles from './Divider.module.css';

export const Divider = forwardRef<HTMLElement, DividerProps>(
  ({ orientation = 'horizontal', label, className, ...rest }, ref) => {
    if (orientation === 'vertical') {
      return (
        <div
          ref={ref as ForwardedRef<HTMLDivElement>}
          role="separator"
          aria-orientation="vertical"
          className={cn(styles.vertical, className)}
          {...(rest as HTMLAttributes<HTMLDivElement>)}
        />
      );
    }

    if (label) {
      return (
        <div
          ref={ref as ForwardedRef<HTMLDivElement>}
          role="separator"
          aria-orientation="horizontal"
          className={cn(styles.withLabel, className)}
          {...(rest as HTMLAttributes<HTMLDivElement>)}
        >
          <hr className={styles.line} aria-hidden="true" />
          <span className={styles.label}>{label}</span>
          <hr className={styles.line} aria-hidden="true" />
        </div>
      );
    }

    return (
      <hr
        ref={ref as ForwardedRef<HTMLHRElement>}
        className={cn(styles.horizontal, className)}
        {...(rest as HTMLAttributes<HTMLHRElement>)}
      />
    );
  },
);

Divider.displayName = 'Divider';

export type { DividerProps } from './Divider.types';
