import type { FieldProps } from '../../internal/Field';
import type { Placement } from '../../internal/usePosition';
import type { CalendarProps } from '../Calendar';
import type { InputVariant } from '../Input';

export interface DatePickerProps
  extends
    FieldProps,
    Pick<CalendarProps, 'minDate' | 'maxDate' | 'isDateDisabled' | 'weekStartsOn' | 'locale'> {
  /** Selected day. `null` means none, and keeps the field controlled. */
  value?: Date | null;
  defaultValue?: Date | null;
  onChange?: (date: Date | null) => void;
  placeholder?: string;
  /** How the chosen day is written. */
  format?: Intl.DateTimeFormatOptions | ((date: Date) => string);
  /** Add a button that empties the field. */
  clearable?: boolean;
  /** Submit with a form as `YYYY-MM-DD`. */
  name?: string;
  id?: string;
  disabled?: boolean;
  required?: boolean;
  variant?: InputVariant;
  placement?: Placement;
  /** Class for the outer wrapper. */
  className?: string;
}
