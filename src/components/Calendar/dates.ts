/** Local-time date helpers. Days are whole dates, never instants. */

export const startOfDay = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

export const addDays = (date: Date, days: number) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);

/** Same day next month, or that month's last day when it is shorter. */
export const addMonths = (date: Date, months: number) => {
  const last = new Date(date.getFullYear(), date.getMonth() + months + 1, 0);
  return new Date(last.getFullYear(), last.getMonth(), Math.min(date.getDate(), last.getDate()));
};

export const isSameDay = (a?: Date | null, b?: Date | null) =>
  Boolean(a && b) && startOfDay(a!).getTime() === startOfDay(b!).getTime();

export const isSameMonth = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();

/** `2026-07-15` in local time, unlike `toISOString`, which can shift the day. */
export const toISODate = (date: Date) =>
  [
    String(date.getFullYear()).padStart(4, '0'),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-');

/** Whole weeks covering the month, starting on `weekStartsOn`. */
export function getMonthWeeks(month: Date, weekStartsOn: number): Date[][] {
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const lead = (first.getDay() - weekStartsOn + 7) % 7;
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  return Array.from({ length: Math.ceil((lead + days) / 7) }, (_, week) =>
    Array.from({ length: 7 }, (__, day) => addDays(first, week * 7 + day - lead)),
  );
}

/** Values from an API can be strings or invalid dates; formatting either one throws. */
export function validDate<T extends Date | null | undefined>(date: T): T | null {
  if (date === undefined) return date;
  const isDate = Object.prototype.toString.call(date) === '[object Date]';
  return isDate && !Number.isNaN((date as Date).getTime()) ? date : null;
}

/** `Intl` throws on locales it can't parse, including the common `en_US`. */
export function safeLocale(locale: string): string {
  const tag = String(locale).replace(/_/g, '-');
  try {
    Intl.getCanonicalLocales(tag);
    return tag;
  } catch {
    return 'en-US';
  }
}
