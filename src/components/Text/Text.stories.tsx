import type { Meta, StoryObj } from '@storybook/react-vite';
import { Text } from './Text';

const meta: Meta<typeof Text> = {
  title: 'Components/Foundation/Text',
  component: Text,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Text>;

export const Default: Story = {
  args: {
    children: 'Default body text',
  },
};

export const Muted: Story = {
  args: {
    color: 'muted',
    children: 'Muted secondary text',
  },
};

export const Truncated: Story = {
  args: {
    truncate: true,
    style: { maxWidth: '12rem' },
    children: 'This is a long text that will be truncated with ellipsis',
  },
};
