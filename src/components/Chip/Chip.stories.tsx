import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Chip } from './Chip';

const meta: Meta<typeof Chip> = {
  title: 'Components/Display/Chip',
  component: Chip,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Chip>;

export const Default: Story = {
  args: { children: 'Chip label' },
};

export const Removable: Story = {
  args: {
    children: 'Removable',
    onRemove: fn(),
  },
};

export const Selected: Story = {
  args: {
    children: 'Selected',
    selected: true,
  },
};

export const Disabled: Story = {
  args: {
    children: 'Disabled',
    disabled: true,
    onRemove: fn(),
  },
};
