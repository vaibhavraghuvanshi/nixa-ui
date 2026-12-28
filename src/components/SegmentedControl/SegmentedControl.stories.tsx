import type { Meta, StoryObj } from '@storybook/react-vite';
import { MoonIcon, SunIcon } from '../../internal/icons';
import { Stack } from '../Stack';
import { SegmentedControl } from './SegmentedControl';

const meta: Meta<typeof SegmentedControl> = {
  title: 'Components/Forms/SegmentedControl',
  component: SegmentedControl,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof SegmentedControl>;

const views = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
];

export const Default: Story = {
  args: { 'aria-label': 'Range', options: views, defaultValue: 'week' },
};

export const IconOnly: Story = {
  args: {
    'aria-label': 'Theme',
    iconOnly: true,
    options: [
      { value: 'light', label: 'Light', icon: <SunIcon /> },
      { value: 'dark', label: 'Dark', icon: <MoonIcon /> },
    ],
  },
};

export const Sizes: Story = {
  render: () => (
    <Stack gap={4} align="start">
      <SegmentedControl aria-label="Small" size="sm" options={views} />
      <SegmentedControl aria-label="Medium" size="md" options={views} />
      <SegmentedControl aria-label="Large" size="lg" options={views} />
    </Stack>
  ),
};

export const FullWidth: Story = {
  args: {
    'aria-label': 'Billing',
    fullWidth: true,
    options: [
      { value: 'monthly', label: 'Monthly' },
      { value: 'yearly', label: 'Yearly' },
    ],
  },
  parameters: { layout: 'padded' },
};

export const Disabled: Story = {
  args: { 'aria-label': 'Range', options: [views[0], { ...views[1], disabled: true }, views[2]] },
};
