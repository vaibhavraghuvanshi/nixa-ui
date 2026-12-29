import type { InputHTMLAttributes, ReactNode } from 'react';

export interface CheckboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'size'
> {
  /** Label next to the control. */
  label?: ReactNode;
  /** Help text under the control. */
  hint?: ReactNode;
  /** Error message. Also marks the control as invalid. */
  error?: ReactNode;
  /** Shows a dash, for a parent whose children are only partly ticked. */
  indeterminate?: boolean;
}
