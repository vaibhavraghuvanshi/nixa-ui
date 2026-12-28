import type { Meta, StoryObj } from '@storybook/react-vite';
import { Select } from './Select';

const options = [
  { value: 'us', label: 'United States' },
  { value: 'uk', label: 'United Kingdom' },
  { value: 'ca', label: 'Canada' },
];

const meta: Meta<typeof Select> = {
  title: 'Components/Forms/Select',
  component: Select,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Select>;

export const Default: Story = {
  args: {
    label: 'Country',
    options,
    placeholder: 'Select a country',
  },
};

export const WithHint: Story = {
  args: {
    label: 'Country',
    options,
    hint: 'Choose your country of residence.',
  },
};

export const WithError: Story = {
  args: {
    label: 'Country',
    options,
    error: 'Please select a country.',
  },
};
