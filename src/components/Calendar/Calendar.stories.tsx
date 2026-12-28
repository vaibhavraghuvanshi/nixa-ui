import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Calendar } from './Calendar';

const meta: Meta<typeof Calendar> = {
  title: 'Components/Data/Calendar',
  component: Calendar,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Calendar>;

export const Default: Story = {
  render: function DefaultStory() {
    const [value, setValue] = useState(new Date(2026, 6, 15));
    const [month, setMonth] = useState(new Date(2026, 6, 1));

    return <Calendar value={value} onChange={setValue} month={month} onMonthChange={setMonth} />;
  },
};

export const Uncontrolled: Story = {
  render: () => <Calendar defaultValue={new Date()} defaultMonth={new Date()} />,
};

export const LimitedRange: Story = {
  args: {
    defaultMonth: new Date(2026, 6, 1),
    minDate: new Date(2026, 6, 6),
    maxDate: new Date(2026, 6, 24),
    isDateDisabled: (date) => date.getDay() === 0 || date.getDay() === 6,
    weekStartsOn: 1,
  },
};

export const Localized: Story = {
  args: { defaultValue: new Date(2026, 6, 15), locale: 'fr-FR', weekStartsOn: 1 },
};
