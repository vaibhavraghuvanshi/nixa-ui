import type { HTMLAttributes } from 'react';

export type CircularProgressSize = 'sm' | 'md' | 'lg';

export type CircularProgressProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  /** Progress from 0 to 100. */
  value?: number;
  /** Spin without a value, when the length is unknown. */
  indeterminate?: boolean;
  /** Overall size. */
  size?: CircularProgressSize;
  /** Ring thickness, as a percentage of the diameter. */
  strokeWidth?: number;
  /** Print the percentage in the middle (best at `lg`). */
  showValue?: boolean;
  className?: string;
  /** Accessible name. */
  label?: string;
};
