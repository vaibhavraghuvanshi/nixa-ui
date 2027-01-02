import { forwardRef, useState } from 'react';
import { useControllableState } from '../../hooks/useControllableState';
import { CalendarGrid } from '../../internal/CalendarGrid';
import { DateField } from '../../internal/DateField';
import {
  addDays,
  isSameDay,
  safeLocale,
  startOfDay,
  toISODate,
  validDate,
} from '../Calendar/dates';
import type { DateRange, DateRangePickerProps } from './DateRangePicker.types';
import styles from './DateRangePicker.module.css';

const ordered = (a: Date, b: Date): DateRange =>
  a <= b ? { start: a, end: b } : { start: b, end: a };

/** Half a range, or one from an API with a broken date, counts as none. */
function validRange(range: DateRange | null | undefined): DateRange | null | undefined {
  if (!range) return range;
  const start = validDate(range.start);
  const end = validDate(range.end);
  return start && end ? ordered(startOfDay(start), startOfDay(end)) : null;
}

/** Shares the month and year where it can: “Jul 15 – 18, 2026”. */
function formatRange(
  { start, end }: DateRange,
  locale: string,
  options: Intl.DateTimeFormatOptions,
) {
  // In every browser since 2021, but not in the ES2020 types
  const format = new Intl.DateTimeFormat(safeLocale(locale), options) as Intl.DateTimeFormat & {
    formatRange?: (start: Date, end: Date) => string;
  };
  const text =
    format.formatRange?.(start, end) ?? `${format.format(start)} – ${format.format(end)}`;
  // Servers and browsers disagree on thin spaces, which would break hydration
  return text.replace(/[\u2009\u202f]/g, ' ');
}

export const DateRangePicker = forwardRef<HTMLButtonElement, DateRangePickerProps>(
  (
    {
      value: valueProp,
      defaultValue = null,
      onChange,
      placeholder = 'Pick dates',
      format = { dateStyle: 'medium' },
      clearable = false,
      allowDisabledInRange = false,
      startName,
      endName,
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
    const [value, setValue] = useControllableState<DateRange | null>({
      value: validRange(valueProp),
      defaultValue: validRange(defaultValue) ?? null,
      onChange,
    });
    const [open, setOpenState] = useState(false);
    // The first day, until there is a last one
    const [first, setFirst] = useState<Date | null>(null);
    const [preview, setPreview] = useState<Date | null>(null);

    const setOpen = (next: boolean) => {
      setOpenState(next);
      setFirst(null);
      setPreview(null);
    };

    /** The range from the first day to this one, unless a day between can't be picked. */
    const rangeTo = (date: Date): DateRange | null => {
      if (!first) return null;
      const range = ordered(first, date);
      if (allowDisabledInRange || !isDateDisabled) return range;
      for (let day = addDays(range.start, 1); day < range.end; day = addDays(day, 1)) {
        if (isDateDisabled(day)) return null;
      }
      return range;
    };

    const shown = first ? ((preview && rangeTo(preview)) ?? { start: first, end: first }) : value;

    const pick = (date: Date) => {
      const range = rangeTo(date);
      if (range) {
        setValue(range);
        setOpen(false);
      } else {
        // No first day yet, or the range would cross an unavailable day: start here
        setFirst(date);
        setPreview(null);
      }
    };

    const text =
      value && (typeof format === 'function' ? format(value) : formatRange(value, locale, format));
    const firstText =
      first &&
      new Intl.DateTimeFormat(safeLocale(locale), {
        dateStyle: 'medium',
      } as Intl.DateTimeFormatOptions).format(first);
    const isEdge = (date: Date) => isSameDay(date, shown?.start) || isSameDay(date, shown?.end);

    return (
      <DateField
        ref={ref}
        {...field}
        {...{ open, text, placeholder, disabled, placement }}
        onOpenChange={setOpen}
        popupLabel="Choose a first and last day"
        clearLabel="Clear dates"
        onClear={clearable && value && !disabled ? () => setValue(null) : undefined}
        inputs={
          !disabled && (
            <>
              {startName && (
                <input type="hidden" name={startName} value={value ? toISODate(value.start) : ''} />
              )}
              {endName && (
                <input type="hidden" name={endName} value={value ? toISODate(value.end) : ''} />
              )}
            </>
          )
        }
      >
        <p className={styles.status} role="status">
          {firstText ? `From ${firstText}. Choose the last day.` : 'Choose the first day.'}
        </p>
        <CalendarGrid
          bordered={false}
          multiple
          anchor={first ?? value?.start ?? null}
          isSelected={isEdge}
          onPick={pick}
          onPreview={setPreview}
          dayClassName={(date) =>
            shown !== null && date > shown.start && date < shown.end && styles.between
          }
          dayNote={(date) => {
            if (isSameDay(date, first)) return 'first day';
            if (first || !value) return undefined;
            if (isSameDay(date, value.start)) return 'first day';
            return isSameDay(date, value.end) ? 'last day' : undefined;
          }}
          {...{ minDate, maxDate, isDateDisabled, weekStartsOn, locale }}
        />
      </DateField>
    );
  },
);

DateRangePicker.displayName = 'DateRangePicker';

export type { DateRange, DateRangePickerProps } from './DateRangePicker.types';
