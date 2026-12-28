import type { Meta, StoryObj } from '@storybook/react-vite';
import { EmailInput } from './EmailInput';

const meta: Meta<typeof EmailInput> = {
  title: 'Components/Forms/EmailInput',
  component: EmailInput,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    fullWidth: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof EmailInput>;

export const Default: Story = {
  args: {
    label: 'Email',
    placeholder: 'you@example.com',
  },
};

export const WithHint: Story = {
  args: {
    label: 'Work email',
    placeholder: 'name@company.com',
    hint: 'We will never share your email.',
  },
};

export const WithError: Story = {
  args: {
    label: 'Email',
    value: 'not-an-email',
    error: 'Please enter a valid email address.',
  },
};
