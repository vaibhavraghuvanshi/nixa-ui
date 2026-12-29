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
  /** Segments to choose from. */
  options: SegmentedControlOption[];
  /** Controlled value. */
  value?: string;
  /** Starting value when uncontrolled. */
  defaultValue?: string;
  /** Called with the new value. */
  onChange?: (value: string) => void;
  /** Overall size. */
  size?: 'sm' | 'md' | 'lg';
  /** Show icons only. Labels stay for screen readers. */
  iconOnly?: boolean;
  /** Fill the container with equal segments. */
  fullWidth?: boolean;
  /** Prevents interaction and dims the control. */
  disabled?: boolean;
  /** Submit the value with a form. */
  name?: string;
}
