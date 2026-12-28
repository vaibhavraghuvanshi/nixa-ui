import type { Meta, StoryObj } from '@storybook/react-vite';
import { HelperText } from './HelperText';

const meta: Meta<typeof HelperText> = {
  title: 'Components/Forms/HelperText',
  component: HelperText,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof HelperText>;

export const Default: Story = {
  args: {
    children: 'Must be at least 8 characters long.',
  },
};
