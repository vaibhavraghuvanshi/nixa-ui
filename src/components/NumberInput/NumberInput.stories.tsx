import type { Meta, StoryObj } from '@storybook/react-vite';
import { NumberInput } from './NumberInput';

const meta: Meta<typeof NumberInput> = {
  title: 'Components/Forms/NumberInput',
  component: NumberInput,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof NumberInput>;

export const Default: Story = {
  args: {
    label: 'Quantity',
    defaultValue: 1,
    min: 0,
    max: 100,
  },
};

export const WithStepper: Story = {
  args: {
    label: 'Amount',
    defaultValue: 5,
    min: 0,
    max: 10,
    showStepper: true,
  },
};

export const WithError: Story = {
  args: {
    label: 'Age',
    error: 'Must be 18 or older.',
  },
};
