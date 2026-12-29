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
  /** Date chosen at first when uncontrolled. */
  defaultValue?: Date | null;
  /** Called with the date, or `null` when cleared. */
  onChange?: (date: Date | null) => void;
  /** Shown while nothing is chosen or typed. */
  placeholder?: string;
  /** How the chosen day is written. */
  format?: Intl.DateTimeFormatOptions | ((date: Date) => string);
  /** Add a button that empties the field. */
  clearable?: boolean;
  /** Submit with a form as `YYYY-MM-DD`. */
  name?: string;
  /** Id of the element. */
  id?: string;
  /** Prevents interaction and dims the control. */
  disabled?: boolean;
  /** Marks the field as required. */
  required?: boolean;
  /** Look of the field. */
  variant?: InputVariant;
  /** Preferred side for the calendar. It flips when there is no room. */
  placement?: Placement;
  /** Class for the outer wrapper. */
  className?: string;
}
