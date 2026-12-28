import type { InputProps } from '../Input';

export interface NumberInputProps extends Omit<
  InputProps,
  'type' | 'min' | 'max' | 'step' | 'wrapperClassName' | 'fieldClassName' | 'fieldStyle'
> {
  min?: number;
  max?: number;
  step?: number;
  /** Show increment/decrement stepper buttons. */
  showStepper?: boolean;
}
