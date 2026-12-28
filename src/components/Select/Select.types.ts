import type { ReactNode, SelectHTMLAttributes } from 'react';
import type { FieldProps } from '../../internal/Field';
import type { InputVariant } from '../Input';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size' | 'multiple'>, FieldProps {
  /** Chrome treatment, shared with `Input`. */
  variant?: InputVariant;
  /** Options to render. For groups, pass `<optgroup>` elements as children instead. */
  options?: SelectOption[];
  /** Shown while nothing is selected. */
  placeholder?: string;
  /** Icon or text before the value. */
  startAdornment?: ReactNode;
}
