import type { Meta, StoryObj } from '@storybook/react-vite';
import { DatePicker } from './DatePicker';

const meta: Meta<typeof DatePicker> = {
  title: 'Components/Forms/DatePicker',
  component: DatePicker,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof DatePicker>;

export const Default: Story = { args: { label: 'Due date' } };

export const Clearable: Story = {
  args: { label: 'Reminder', clearable: true, defaultValue: new Date(2026, 6, 15) },
};

/** Weekdays in the coming month only. */
export const LimitedDays: Story = {
  render: () => {
    const today = new Date();
    return (
      <DatePicker
        label="Delivery"
        hint="We deliver on weekdays"
        minDate={today}
        maxDate={new Date(today.getFullYear(), today.getMonth() + 1, today.getDate())}
        isDateDisabled={(date) => date.getDay() === 0 || date.getDay() === 6}
      />
    );
  },
};

export const Localized: Story = {
  args: {
    label: 'Datum',
    locale: 'de-DE',
    weekStartsOn: 1,
    placeholder: 'Datum wählen',
    defaultValue: new Date(2026, 6, 15),
    format: { dateStyle: 'long' },
  },
};

export const WithError: Story = {
  args: { label: 'Start date', required: true, error: 'Choose a start date' },
};

export const Disabled: Story = {
  args: { label: 'Renewal', disabled: true, defaultValue: new Date(2026, 6, 15) },
};
