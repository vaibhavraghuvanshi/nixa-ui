import type { Meta, StoryObj } from '@storybook/react-vite';
import { Kbd } from './Kbd';

const meta: Meta<typeof Kbd> = {
  title: 'Components/Display/Kbd',
  component: Kbd,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Kbd>;

export const Default: Story = { args: { children: 'Esc' } };

export const Combination: Story = {
  render: () => (
    <span style={{ display: 'inline-flex', gap: 4 }}>
      <Kbd>Ctrl</Kbd>
      <Kbd>Shift</Kbd>
      <Kbd>P</Kbd>
    </span>
  ),
};

export const Small: Story = { args: { children: 'K', size: 'sm' } };
