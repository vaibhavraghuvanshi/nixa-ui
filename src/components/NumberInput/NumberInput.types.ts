import type { InputProps } from '../Input';

export interface NumberInputProps extends Omit<
  InputProps,
  'type' | 'min' | 'max' | 'step' | 'wrapperClassName' | 'fieldClassName' | 'fieldStyle'
> {
  /** Smallest value allowed. */
  min?: number;
  /** Largest value allowed. */
  max?: number;
  /** Amount each step adds or removes. */
  step?: number;
  /** Show increment/decrement stepper buttons. */
  showStepper?: boolean;
}
