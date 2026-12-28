import type { Meta, StoryObj } from '@storybook/react-vite';
import { Skeleton } from './Skeleton';

const meta: Meta<typeof Skeleton> = {
  title: 'Components/Display/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Skeleton>;

export const Text: Story = {
  args: { variant: 'text', width: '12rem' },
};

export const TextLines: Story = {
  args: { variant: 'text', lines: 3, width: '16rem' },
};

export const Circular: Story = {
  args: { variant: 'circular' },
};

export const Rectangular: Story = {
  args: { variant: 'rectangular', width: '16rem', height: '6rem' },
};
