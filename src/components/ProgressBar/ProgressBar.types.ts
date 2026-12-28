import type { HTMLAttributes } from 'react';

export type ProgressBarVariant = 'primary' | 'success' | 'warning' | 'danger';
export type ProgressBarSize = 'sm' | 'md' | 'lg';

export type ProgressBarProps = HTMLAttributes<HTMLDivElement> & {
  /** Progress so far. Leave it out when the amount is unknown. */
  value?: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  variant?: ProgressBarVariant;
  size?: ProgressBarSize;
  className?: string;
};
