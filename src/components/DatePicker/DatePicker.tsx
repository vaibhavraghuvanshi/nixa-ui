import { forwardRef, useState } from 'react';
import { useControllableState } from '../../hooks/useControllableState';
import { DateField } from '../../internal/DateField';
import { Calendar } from '../Calendar';
import { safeLocale, toISODate, validDate } from '../Calendar/dates';
import type { DatePickerProps } from './DatePicker.types';

export const DatePicker = forwardRef<HTMLButtonElement, DatePickerProps>(
  (
    {
      value: valueProp,
      defaultValue = null,
      onChange,
      placeholder = 'Pick a date',
      format = { dateStyle: 'medium' },
      clearable = false,
      name,
      disabled = false,
      placement = 'bottom-start',
      locale = 'en-US',
      minDate,
      maxDate,
      isDateDisabled,
      weekStartsOn,
      ...field
    },
    ref,
  ) => {
    const [value, setValue] = useControllableState<Date | null>({
      value: validDate(valueProp),
      defaultValue: validDate(defaultValue),
      onChange,
    });
    const [open, setOpen] = useState(false);

    const text =
      value &&
      (typeof format === 'function'
        ? format(value)
        : new Intl.DateTimeFormat(safeLocale(locale), format).format(value));

    return (
      <DateField
        ref={ref}
        {...field}
        {...{ open, text, placeholder, disabled, placement }}
        onOpenChange={setOpen}
        popupLabel="Choose a date"
        clearLabel="Clear date"
        onClear={clearable && value && !disabled ? () => setValue(null) : undefined}
        inputs={
          name &&
          !disabled && <input type="hidden" name={name} value={value ? toISODate(value) : ''} />
        }
      >
        <Calendar
          bordered={false}
          value={value}
          onChange={(date) => {
            setValue(date);
            setOpen(false);
          }}
          {...{ minDate, maxDate, isDateDisabled, weekStartsOn, locale }}
        />
      </DateField>
    );
  },
);

DatePicker.displayName = 'DatePicker';

export type { DatePickerProps } from './DatePicker.types';
