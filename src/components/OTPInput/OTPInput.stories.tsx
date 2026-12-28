import type { Meta, StoryObj } from '@storybook/react-vite';
import { OTPInput } from './OTPInput';

const meta: Meta<typeof OTPInput> = {
  title: 'Components/Forms/OTPInput',
  component: OTPInput,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof OTPInput>;

export const Default: Story = {
  args: {
    length: 6,
  },
};

export const FourDigits: Story = {
  args: {
    length: 4,
  },
};

export const Disabled: Story = {
  args: {
    defaultValue: '123456',
    disabled: true,
  },
};
