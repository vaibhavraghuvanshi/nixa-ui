import type { HTMLAttributes, InputHTMLAttributes, ReactNode } from 'react';

export type RadioGroupOrientation = 'horizontal' | 'vertical';

export interface RadioGroupProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'onChange' | 'defaultValue'
> {
  /** Form field name. Generated when omitted. */
  name?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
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
  required?: boolean;
}

export interface RadioProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'size' | 'value' | 'onChange'
> {
  value: string;
  label?: ReactNode;
  /** Secondary line under the label. */
  description?: ReactNode;
  disabled?: boolean;
}

export interface RadioGroupContextValue {
  name: string;
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  required?: boolean;
}
