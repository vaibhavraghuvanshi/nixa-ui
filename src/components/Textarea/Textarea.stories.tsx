import type { Meta, StoryObj } from '@storybook/react-vite';
import { Textarea } from './Textarea';

const meta: Meta<typeof Textarea> = {
  title: 'Components/Forms/Textarea',
  component: Textarea,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Textarea>;

export const Default: Story = {
  args: {
    label: 'Description',
    placeholder: 'Enter description...',
  },
};

export const NoResize: Story = {
  args: {
    label: 'Notes',
    resize: 'none',
  },
};

export const WithError: Story = {
  args: {
    label: 'Bio',
    error: 'Bio is required.',
  },
};
