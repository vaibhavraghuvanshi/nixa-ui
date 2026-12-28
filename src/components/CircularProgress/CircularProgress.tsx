import { forwardRef, useMemo } from 'react';
import { cn } from '../../utils/cn';
import type { CircularProgressProps } from './CircularProgress.types';
import styles from './CircularProgress.module.css';

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export const CircularProgress = forwardRef<HTMLDivElement, CircularProgressProps>(
  (
    {
      value,
      indeterminate = false,
      size = 'md',
      strokeWidth = 8,
      showValue = false,
      className,
      label,
      ...rest
    },
    ref,
  ) => {
    const isIndeterminate = indeterminate || value === undefined;
    const normalizedValue = clamp(value ?? 0, 0, 100);

    const { radius, circumference, offset } = useMemo(() => {
      const r = 50 - strokeWidth / 2;
      const c = 2 * Math.PI * r;
      const o = c - (normalizedValue / 100) * c;
      return { radius: r, circumference: c, offset: o };
    }, [strokeWidth, normalizedValue]);

    return (
      <div
        ref={ref}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={isIndeterminate ? undefined : normalizedValue}
        aria-label={label ?? (isIndeterminate ? 'Loading' : 'Progress')}
        className={cn(styles.root, styles[size], className)}
        {...rest}
      >
        <svg
          viewBox="0 0 100 100"
          className={cn(styles.svg, isIndeterminate && styles.indeterminate)}
          aria-hidden="true"
        >
          <circle className={styles.track} cx="50" cy="50" r={radius} strokeWidth={strokeWidth} />
          <circle
            className={styles.indicator}
            cx="50"
            cy="50"
            r={radius}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={isIndeterminate ? circumference * 0.75 : offset}
          />
        </svg>
        {showValue && !isIndeterminate && (
          <span className={styles.value} aria-hidden="true">
            {Math.round(normalizedValue)}%
          </span>
        )}
      </div>
    );
  },
);

CircularProgress.displayName = 'CircularProgress';

export type { CircularProgressProps, CircularProgressSize } from './CircularProgress.types';
