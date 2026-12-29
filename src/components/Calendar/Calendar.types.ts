import type { HTMLAttributes } from 'react';

export type CalendarProps = Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> & {
  /** Selected day. `null` means none, and keeps the calendar controlled. */
  value?: Date | null;
  /** Day chosen at first when uncontrolled. */
  defaultValue?: Date | null;
  /** Called with the chosen day. */
  onChange?: (date: Date) => void;
  /** Controlled visible month. */
  month?: Date;
  /** Month shown at first when uncontrolled. */
  defaultMonth?: Date;
  /** Called when another month is shown. */
  onMonthChange?: (month: Date) => void;
  /** First day that can be picked. */
  minDate?: Date;
  /** Last day that can be picked. */
  maxDate?: Date;
  /** Rule out more days, such as weekends. */
  isDateDisabled?: (date: Date) => boolean;
  /** 0 for Sunday, 1 for Monday. */
  weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  /** BCP 47 tag for month and day names. */
  locale?: string;
  /** Draw the outline and surface. */
  bordered?: boolean;
  className?: string;
};

export type CalendarDayProps = {
  date: Date;
  label: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  isSelected: boolean;
  onSelect: (date: Date) => void;
};
