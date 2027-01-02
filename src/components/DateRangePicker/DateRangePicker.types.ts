import type { DatePickerProps } from '../DatePicker';

/** Two whole days, both included. They can be the same day. */
export interface DateRange {
  start: Date;
  end: Date;
}

export interface DateRangePickerProps extends Omit<
  DatePickerProps,
  'value' | 'defaultValue' | 'onChange' | 'format' | 'name'
> {
  /** Selected days. `null` means none, and keeps the field controlled. */
  value?: DateRange | null;
  /** Days chosen at first when uncontrolled. */
  defaultValue?: DateRange | null;
  /** Called once both days are chosen, or with `null` when cleared. */
  onChange?: (range: DateRange | null) => void;
  /** How the chosen days are written. */
  format?: Intl.DateTimeFormatOptions | ((range: DateRange) => string);
  /** Let a range run over days that can't be picked, such as weekends in a holiday. */
  allowDisabledInRange?: boolean;
  /** Submit the first day with a form as `YYYY-MM-DD`. */
  startName?: string;
  /** Submit the last day with a form as `YYYY-MM-DD`. */
  endName?: string;
}
