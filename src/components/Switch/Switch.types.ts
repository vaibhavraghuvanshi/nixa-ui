import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type SwitchSize = 'sm' | 'md';

export interface SwitchProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'value' | 'children' | 'type'
> {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: ReactNode;
  /** Secondary line under the label. */
  description?: ReactNode;
  disabled?: boolean;
  size?: SwitchSize;
  /** Submit the switch with a form, like a native checkbox. */
  name?: string;
  /** Submitted value while on. */
  value?: string;
  /** Class for the outer label. */
  className?: string;
}
