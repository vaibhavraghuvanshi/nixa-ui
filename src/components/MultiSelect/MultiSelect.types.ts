import type { ReactNode } from 'react';
import type { FieldProps } from '../../internal/Field';
import type { InputVariant } from '../Input';

export interface MultiSelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface MultiSelectProps extends FieldProps {
  /** Options to choose from. */
  options: MultiSelectOption[];
  /** Controlled list of chosen values. */
  value?: string[];
  /** Values chosen at first when uncontrolled. */
  defaultValue?: string[];
  /** Called with every chosen value. */
  onChange?: (values: string[]) => void;
  /** Chrome treatment, shared with `Input`. */
  variant?: InputVariant;
  /** Shown while nothing is chosen or typed. */
  placeholder?: string;
  /** Show up to this many selections by name before switching to "N selected". */
  maxDisplayed?: number;
  /** Shown when there are no options. */
  emptyMessage?: ReactNode;
  /** Prevents interaction and dims the control. */
  disabled?: boolean;
  /** Marks the field as required. */
  required?: boolean;
  /** Submit the selection with a form, one entry per value. */
  name?: string;
  /** Id of the element. */
  id?: string;
  /** Class for the outer wrapper. */
  className?: string;
}
