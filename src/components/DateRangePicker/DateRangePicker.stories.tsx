import type { Meta, StoryObj } from '@storybook/react-vite';
import { DateRangePicker } from './DateRangePicker';

const meta: Meta<typeof DateRangePicker> = {
  title: 'Components/Forms/DateRangePicker',
  component: DateRangePicker,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof DateRangePicker>;

export const Default: Story = { args: { label: 'Stay' } };

export const Clearable: Story = {
  args: {
    label: 'Report period',
    clearable: true,
    defaultValue: { start: new Date(2026, 6, 13), end: new Date(2026, 6, 17) },
  },
};

/** A range can't run over the 18th to 20th, so choosing a day past them starts again there. */
export const BookedDays: Story = {
  args: {
    label: 'Cabin',
    hint: '18 to 20 July are booked',
    defaultValue: { start: new Date(2026, 6, 7), end: new Date(2026, 6, 10) },
    minDate: new Date(2026, 6, 1),
    isDateDisabled: (date) =>
      date.getFullYear() === 2026 &&
      date.getMonth() === 6 &&
      date.getDate() >= 18 &&
      date.getDate() <= 20,
  },
};

/** Time off starts and ends on a weekday, but can run over a weekend. */
export const OverWeekends: Story = {
  args: {
    label: 'Time off',
    allowDisabledInRange: true,
    weekStartsOn: 1,
    isDateDisabled: (date) => date.getDay() === 0 || date.getDay() === 6,
    defaultValue: { start: new Date(2026, 6, 9), end: new Date(2026, 6, 14) },
  },
};

export const Localized: Story = {
  args: {
    label: 'Zeitraum',
    locale: 'de-DE',
    weekStartsOn: 1,
    defaultValue: { start: new Date(2026, 6, 28), end: new Date(2026, 7, 4) },
    format: { dateStyle: 'long' },
  },
};

export const WithError: Story = {
  args: { label: 'Dates', required: true, error: 'Choose your dates' },
};
