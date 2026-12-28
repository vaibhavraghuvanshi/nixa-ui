import type { HTMLAttributes } from 'react';

export type CircularProgressSize = 'sm' | 'md' | 'lg';

export type CircularProgressProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  value?: number;
  indeterminate?: boolean;
  size?: CircularProgressSize;
  /** Ring thickness, as a percentage of the diameter. */
  strokeWidth?: number;
  /** Print the percentage in the middle (best at `lg`). */
  showValue?: boolean;
  className?: string;
  label?: string;
};
