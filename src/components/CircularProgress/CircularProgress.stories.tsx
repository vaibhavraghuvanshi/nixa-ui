import type { Meta, StoryObj } from '@storybook/react-vite';
import { CircularProgress } from './CircularProgress';

const meta: Meta<typeof CircularProgress> = {
  title: 'Components/Display/CircularProgress',
  component: CircularProgress,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof CircularProgress>;

export const Determinate: Story = {
  args: {
    value: 65,
    size: 'md',
  },
};

export const Indeterminate: Story = {
  args: {
    indeterminate: true,
    size: 'lg',
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <CircularProgress value={40} size="sm" />
      <CircularProgress value={60} size="md" />
      <CircularProgress value={80} size="lg" />
    </div>
  ),
};
