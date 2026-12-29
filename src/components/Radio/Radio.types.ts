import type { HTMLAttributes, InputHTMLAttributes, ReactNode } from 'react';

export type RadioGroupOrientation = 'horizontal' | 'vertical';

export interface RadioGroupProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'onChange' | 'defaultValue'
> {
  /** Form field name. Generated when omitted. */
  name?: string;
  /** Controlled chosen value. */
  value?: string;
  /** Starting value when uncontrolled. */
  defaultValue?: string;
  /** Called with the new value. */
  onChange?: (value: string) => void;
  /** Direction the items run in. */
  orientation?: RadioGroupOrientation;
  children: ReactNode;
  /** Names the group. */
  label?: ReactNode;
  /** Helper text shown below the options. */
  hint?: ReactNode;
  /** Error message; when set, marks the group as invalid. */
  error?: ReactNode;
  /** Disable every option. */
  disabled?: boolean;
  /** Marks the field as required. */
  required?: boolean;
}

export interface RadioProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'size' | 'value' | 'onChange'
> {
  /** Value this option stands for. */
  value: string;
  /** Label next to the control. */
  label?: ReactNode;
  /** Secondary line under the label. */
  description?: ReactNode;
  /** Prevents interaction and dims the control. */
  disabled?: boolean;
}

export interface RadioGroupContextValue {
  name: string;
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  required?: boolean;
}
