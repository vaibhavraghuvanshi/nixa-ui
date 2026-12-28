import type { InputProps } from '../Input';

export interface SearchInputProps extends Omit<InputProps, 'type' | 'startAdornment'> {
  /** Called when the clear button is clicked, after `onChange` reports the empty value. */
  onClear?: () => void;
  /** Swap the search icon for a spinner while results load. */
  loading?: boolean;
}
