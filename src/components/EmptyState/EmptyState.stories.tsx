import type { Meta, StoryObj } from '@storybook/react-vite';
import { EmptyState } from './EmptyState';
import { Button } from '../Button';

const meta: Meta<typeof EmptyState> = {
  title: 'Components/Display/EmptyState',
  component: EmptyState,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof EmptyState>;

export const Default: Story = {
  args: {
    title: 'No results found',
    description: 'Try adjusting your filters or search terms.',
    icon: '📭',
    action: <Button size="sm">Clear filters</Button>,
  },
};

export const Minimal: Story = {
  args: {
    title: 'Nothing here yet',
  },
};
