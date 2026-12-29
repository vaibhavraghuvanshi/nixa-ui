import type { InputHTMLAttributes, ReactNode } from 'react';
import type { FieldProps } from '../../internal/Field';
import type { InputVariant } from '../Input';

export type AutocompleteOption = string | { value: string; label: string };

export interface AutocompleteProps
  extends
    Omit<
      InputHTMLAttributes<HTMLInputElement>,
      'size' | 'type' | 'value' | 'defaultValue' | 'onChange' | 'onSelect'
    >,
    FieldProps {
  /** Suggestions, as strings or `{ value, label }`. */
  options: AutocompleteOption[];
  /** The text in the input. */
  value?: string;
  /** Starting value when uncontrolled. */
  defaultValue?: string;
  /** Called with the text as it changes. */
  onChange?: (value: string) => void;
  /** Called with the option's `value` when one is picked. */
  onSelect?: (value: string) => void;
  /** Replaces the default "contains" matching. Return `true` to keep an option. */
  filter?: (option: { value: string; label: string }, query: string) => boolean;
  /** Show a spinner while options are being fetched. */
  loading?: boolean;
  /** Shown when nothing matches. */
  emptyMessage?: ReactNode;
  /** Chrome treatment, shared with `Input`. */
  variant?: InputVariant;
  /** Icon or text before the input. */
  startAdornment?: ReactNode;
}

export function normalizeOption(option: AutocompleteOption): { value: string; label: string } {
  return typeof option === 'string' ? { value: option, label: option } : option;
}
