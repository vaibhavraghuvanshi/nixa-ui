import type { Meta, StoryObj } from '@storybook/react-vite';
import { Label } from './Label';

const meta: Meta<typeof Label> = {
  title: 'Components/Forms/Label',
  component: Label,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Label>;

export const Default: Story = {
  args: {
    htmlFor: 'name',
    children: 'Full name',
  },
};

export const Required: Story = {
  args: {
    htmlFor: 'email',
    children: 'Email address',
    required: true,
  },
};
