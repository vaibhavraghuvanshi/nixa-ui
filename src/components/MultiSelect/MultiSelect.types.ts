import type { ReactNode } from 'react';
import type { FieldProps } from '../../internal/Field';
import type { InputVariant } from '../Input';

export interface MultiSelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface MultiSelectProps extends FieldProps {
  options: MultiSelectOption[];
  value?: string[];
  defaultValue?: string[];
  onChange?: (values: string[]) => void;
  /** Chrome treatment, shared with `Input`. */
  variant?: InputVariant;
  placeholder?: string;
  /** Show up to this many selections by name before switching to "N selected". */
  maxDisplayed?: number;
  /** Shown when there are no options. */
  emptyMessage?: ReactNode;
  disabled?: boolean;
  required?: boolean;
  /** Submit the selection with a form, one entry per value. */
  name?: string;
  id?: string;
  /** Class for the outer wrapper. */
  className?: string;
}
