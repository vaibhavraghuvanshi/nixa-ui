import { forwardRef, useMemo } from 'react';
import { cn } from '../../utils/cn';
import type { ProgressBarProps } from './ProgressBar.types';
import styles from './ProgressBar.module.css';

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export const ProgressBar = forwardRef<HTMLDivElement, ProgressBarProps>(
  (
    {
      value,
      max = 100,
      label,
      showValue = false,
      variant = 'primary',
      size = 'md',
      className,
      ...rest
    },
    ref,
  ) => {
    const isIndeterminate = value === undefined;
    const percent = useMemo(() => {
      const safeMax = max > 0 ? max : 100;
      return clamp(((value ?? 0) / safeMax) * 100, 0, 100);
    }, [value, max]);

    return (
      <div ref={ref} className={cn(styles.wrapper, className)} {...rest}>
        {(label || showValue) && (
          <div className={styles.header}>
            {label && <span>{label}</span>}
            {showValue && !isIndeterminate && (
              <span className={styles.value}>{Math.round(percent)}%</span>
            )}
          </div>
        )}
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={max}
          aria-valuenow={isIndeterminate ? undefined : clamp(value, 0, max)}
          aria-label={rest['aria-label'] ?? label ?? 'Progress'}
          className={cn(styles.track, styles[size])}
        >
          <div
            className={cn(styles.bar, styles[variant], isIndeterminate && styles.indeterminate)}
            style={isIndeterminate ? undefined : { transform: `scaleX(${percent / 100})` }}
          />
        </div>
      </div>
    );
  },
);

ProgressBar.displayName = 'ProgressBar';

export type { ProgressBarProps, ProgressBarVariant, ProgressBarSize } from './ProgressBar.types';
