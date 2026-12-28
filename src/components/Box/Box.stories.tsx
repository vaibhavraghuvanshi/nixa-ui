import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from './Box';

const meta: Meta<typeof Box> = {
  title: 'Components/Foundation/Box',
  component: Box,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Box>;

export const Basic: Story = {
  args: {
    p: 4,
    bg: 'var(--nixa-color-surface-muted)',
    border: true,
    rounded: true,
    children: 'Box content',
  },
};

export const WithShadow: Story = {
  args: {
    p: 6,
    shadow: 'md',
    rounded: true,
    children: 'Elevated box',
  },
};
