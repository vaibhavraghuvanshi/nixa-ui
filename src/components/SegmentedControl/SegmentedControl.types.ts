import type { HTMLAttributes, ReactNode } from 'react';

export interface SegmentedControlOption {
  value: string;
  label: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
}

export interface SegmentedControlProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'onChange' | 'defaultValue'
> {
  options: SegmentedControlOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  size?: 'sm' | 'md' | 'lg';
  /** Show icons only. Labels stay for screen readers. */
  iconOnly?: boolean;
  /** Fill the container with equal segments. */
  fullWidth?: boolean;
  disabled?: boolean;
  /** Submit the value with a form. */
  name?: string;
}
