import type { HTMLAttributes } from 'react';

export type ProgressBarVariant = 'primary' | 'success' | 'warning' | 'danger';
export type ProgressBarSize = 'sm' | 'md' | 'lg';

export type ProgressBarProps = HTMLAttributes<HTMLDivElement> & {
  /** Progress so far. Leave it out when the amount is unknown. */
  value?: number;
  /** Value that counts as complete. */
  max?: number;
  /** Text above the bar, and its accessible name. */
  label?: string;
  /** Show the percentage. */
  showValue?: boolean;
  /** Colour and meaning. */
  variant?: ProgressBarVariant;
  /** Thickness of the bar. */
  size?: ProgressBarSize;
  className?: string;
};
