import { forwardRef } from 'react';
import { useControllableState } from '../../hooks/useControllableState';
import { CalendarGrid } from '../../internal/CalendarGrid';
import type { CalendarProps } from './Calendar.types';
import { isSameDay, validDate } from './dates';

export const Calendar = forwardRef<HTMLDivElement, CalendarProps>(
  (
    {
      value,
      defaultValue = null,
      onChange,
      weekStartsOn = 0,
      locale = 'en-US',
      bordered = true,
      ...rest
    },
    ref,
  ) => {
    const [selected, setSelected] = useControllableState<Date | null>({
      value: validDate(value),
      defaultValue: validDate(defaultValue),
      onChange: (date) => date && onChange?.(date),
    });
    return (
      <CalendarGrid
        ref={ref}
        anchor={selected}
        isSelected={(date) => isSameDay(date, selected)}
        onPick={setSelected}
        {...{ weekStartsOn, locale, bordered }}
        {...rest}
      />
    );
  },
);

Calendar.displayName = 'Calendar';

export type { CalendarProps, CalendarDayProps } from './Calendar.types';
