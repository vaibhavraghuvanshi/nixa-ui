import type { Meta, StoryObj } from '@storybook/react-vite';
import { Spinner } from './Spinner';

const meta: Meta<typeof Spinner> = {
  title: 'Components/Feedback/Spinner',
  component: Spinner,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Spinner>;

export const Default: Story = {
  args: {
    size: 'md',
  },
};

export const Small: Story = {
  args: {
    size: 'sm',
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
  },
};

export const VisibleLabel: Story = {
  args: {
    label: 'Loading data…',
    labelVisible: true,
  },
};

export const Colors: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
      <Spinner color="primary" label="Primary" labelVisible />
      <Spinner color="secondary" label="Secondary" labelVisible />
      <span style={{ color: '#dc2626' }}>
        <Spinner color="current" label="Current color" labelVisible />
      </span>
    </div>
  ),
};
