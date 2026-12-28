import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar } from './Avatar';

const meta: Meta<typeof Avatar> = {
  title: 'Components/Display/Avatar',
  component: Avatar,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Avatar>;

export const WithImage: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?u=nixa',
    alt: 'User avatar',
    size: 'lg',
  },
};

export const WithInitials: Story = {
  args: {
    name: 'Jane Doe',
    size: 'lg',
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <Avatar name="Small User" size="sm" />
      <Avatar name="Medium User" size="md" />
      <Avatar name="Large User" size="lg" />
      <Avatar name="Extra Large" size="xl" />
    </div>
  ),
};

export const RoundedMd: Story = {
  args: {
    name: 'Square-ish',
    rounded: 'md',
    size: 'lg',
  },
};
