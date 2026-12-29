import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type SwitchSize = 'sm' | 'md';

export interface SwitchProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'value' | 'children' | 'type'
> {
  /** Controlled on or off. */
  checked?: boolean;
  /** On at first when uncontrolled. */
  defaultChecked?: boolean;
  /** Called with the new state. */
  onCheckedChange?: (checked: boolean) => void;
  /** Label next to the control. */
  label?: ReactNode;
  /** Secondary line under the label. */
  description?: ReactNode;
  /** Prevents interaction and dims the control. */
  disabled?: boolean;
  /** Overall size. */
  size?: SwitchSize;
  /** Submit the switch with a form, like a native checkbox. */
  name?: string;
  /** Submitted value while on. */
  value?: string;
  /** Class for the outer label. */
  className?: string;
}
