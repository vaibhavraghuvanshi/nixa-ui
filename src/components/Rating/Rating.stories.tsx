import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack } from '../Stack';
import { Rating } from './Rating';

const meta: Meta<typeof Rating> = {
  title: 'Components/Forms/Rating',
  component: Rating,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Rating>;

export const Default: Story = { args: { defaultValue: 3, label: 'Rate your stay' } };

/** Averages show part of a star. */
export const ReadOnly: Story = { args: { readOnly: true, value: 4.3 } };

export const Sizes: Story = {
  render: () => (
    <Stack gap={3} align="start">
      <Rating size="sm" defaultValue={2} label="Small" />
      <Rating size="md" defaultValue={3} label="Medium" />
      <Rating size="lg" defaultValue={4} label="Large" />
    </Stack>
  ),
};

export const Disabled: Story = { args: { disabled: true, defaultValue: 3 } };
