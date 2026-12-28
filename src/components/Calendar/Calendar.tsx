import { forwardRef, useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { useControllableState } from '../../hooks/useControllableState';
import { ChevronLeftIcon, ChevronRightIcon } from '../../internal/icons';
import { cn } from '../../utils/cn';
import type { CalendarProps } from './Calendar.types';
import {
  addDays,
  addMonths,
  getMonthWeeks,
  isSameDay,
  isSameMonth,
  safeLocale,
  startOfDay,
  toISODate,
  validDate,
} from './dates';
import styles from './Calendar.module.css';

export const Calendar = forwardRef<HTMLDivElement, CalendarProps>(
  (
    {
      value: valueProp,
      defaultValue = null,
      onChange,
      month: monthProp,
      defaultMonth: defaultMonthProp,
      onMonthChange,
      minDate: minDateProp,
      maxDate: maxDateProp,
      isDateDisabled,
      weekStartsOn = 0,
      locale: localeProp = 'en-US',
      bordered = true,
      className,
      ...rest
    },
    ref,
  ) => {
    const locale = useMemo(() => safeLocale(localeProp), [localeProp]);
    const minDate = validDate(minDateProp);
    const maxDate = validDate(maxDateProp);
    const today = useMemo(() => startOfDay(new Date()), []);
    const [selected, setSelected] = useControllableState<Date | null>({
      value: validDate(valueProp),
      defaultValue: validDate(defaultValue),
      onChange: (date) => date && onChange?.(date),
    });
    const [month, setMonth] = useControllableState<Date>({
      value: validDate(monthProp) ?? undefined,
      defaultValue: startOfDay(validDate(defaultMonthProp) ?? selected ?? today),
      onChange: onMonthChange,
    });
    const [focused, setFocused] = useState<Date | null>(null);
    const gridRef = useRef<HTMLDivElement>(null);
    const shouldFocus = useRef(false);

    const showMonth = (date: Date) => setMonth(new Date(date.getFullYear(), date.getMonth(), 1));

    const weeks = useMemo(() => getMonthWeeks(month, weekStartsOn), [month, weekStartsOn]);
    const { monthLabel, weekdays } = useMemo(() => {
      const short = new Intl.DateTimeFormat(locale, { weekday: 'short' });
      const long = new Intl.DateTimeFormat(locale, { weekday: 'long' });
      return {
        monthLabel: new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(
          month,
        ),
        weekdays: weeks[0].map((date) => ({
          short: short.format(date).slice(0, 2),
          long: long.format(date),
        })),
      };
    }, [locale, month, weeks]);
    const dayFormat = useMemo(
      () =>
        new Intl.DateTimeFormat(locale, {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        }),
      [locale],
    );

    const isDisabled = (date: Date) =>
      Boolean(
        (minDate && date < startOfDay(minDate)) ||
        (maxDate && date > startOfDay(maxDate)) ||
        isDateDisabled?.(date),
      );

    // The grid is one tab stop: wherever focus was, else the selection, else today
    const tabStop =
      [focused, selected, today].find((date) => date && isSameMonth(date, month)) ??
      new Date(month.getFullYear(), month.getMonth(), 1);

    useEffect(() => {
      if (!shouldFocus.current || !focused) return;
      shouldFocus.current = false;
      gridRef.current?.querySelector<HTMLElement>(`[data-date="${toISODate(focused)}"]`)?.focus();
    }, [focused, month]);

    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
      const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
      const weekday = (tabStop.getDay() - weekStartsOn + 7) % 7;
      const moves: Record<string, () => Date> = {
        ArrowLeft: () => addDays(tabStop, rtl ? 1 : -1),
        ArrowRight: () => addDays(tabStop, rtl ? -1 : 1),
        ArrowUp: () => addDays(tabStop, -7),
        ArrowDown: () => addDays(tabStop, 7),
        Home: () => addDays(tabStop, -weekday),
        End: () => addDays(tabStop, 6 - weekday),
        PageUp: () => addMonths(tabStop, event.shiftKey ? -12 : -1),
        PageDown: () => addMonths(tabStop, event.shiftKey ? 12 : 1),
      };
      const move = moves[event.key];
      if (!move) return;
      event.preventDefault();
      const next = move();
      shouldFocus.current = true;
      setFocused(next);
      if (!isSameMonth(next, month)) showMonth(next);
    };

    return (
      <div
        ref={ref}
        className={cn(styles.calendar, bordered && styles.bordered, className)}
        {...rest}
      >
        <div className={styles.header}>
          <button
            type="button"
            className={styles.navButton}
            aria-label="Previous month"
            disabled={
              Boolean(minDate) &&
              addDays(new Date(month.getFullYear(), month.getMonth(), 1), -1) < startOfDay(minDate!)
            }
            onClick={() => showMonth(addMonths(month, -1))}
          >
            <ChevronLeftIcon className={styles.navIcon} />
          </button>
          <span className={styles.title} aria-live="polite">
            {monthLabel}
          </span>
          <button
            type="button"
            className={styles.navButton}
            aria-label="Next month"
            disabled={
              Boolean(maxDate) &&
              new Date(month.getFullYear(), month.getMonth() + 1, 1) > startOfDay(maxDate!)
            }
            onClick={() => showMonth(addMonths(month, 1))}
          >
            <ChevronRightIcon className={styles.navIcon} />
          </button>
        </div>

        <div
          ref={gridRef}
          className={styles.grid}
          role="grid"
          aria-label={monthLabel}
          onKeyDown={handleKeyDown}
        >
          <div className={styles.row} role="row">
            {weekdays.map((day) => (
              <span
                key={day.long}
                className={styles.weekday}
                role="columnheader"
                aria-label={day.long}
              >
                {day.short}
              </span>
            ))}
          </div>
          {weeks.map((week) => (
            <div key={toISODate(week[0])} className={styles.row} role="row">
              {week.map((date) => {
                const isSelected = isSameDay(date, selected);
                const disabled = isDisabled(date);
                return (
                  <button
                    key={toISODate(date)}
                    type="button"
                    role="gridcell"
                    data-date={toISODate(date)}
                    tabIndex={isSameDay(date, tabStop) ? 0 : -1}
                    data-autofocus={isSameDay(date, tabStop) || undefined}
                    className={cn(
                      styles.day,
                      !isSameMonth(date, month) && styles.outside,
                      isSameDay(date, today) && styles.today,
                      isSelected && styles.selected,
                    )}
                    aria-label={dayFormat.format(date)}
                    aria-selected={isSelected}
                    aria-current={isSameDay(date, today) ? 'date' : undefined}
                    // Still focusable, so arrow keys don't skip over days unannounced
                    aria-disabled={disabled || undefined}
                    onClick={() => {
                      if (disabled) return;
                      setFocused(date);
                      setSelected(date);
                      if (!isSameMonth(date, month)) showMonth(date);
                    }}
                  >
                    {date.getDate()}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    );
  },
);

Calendar.displayName = 'Calendar';

export type { CalendarProps, CalendarDayProps } from './Calendar.types';
