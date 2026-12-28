import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconButton } from './IconButton';

const PlusIcon = () => (
  <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const meta: Meta<typeof IconButton> = {
  title: 'Components/Buttons/IconButton',
  component: IconButton,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'danger', 'ghost'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    loading: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof IconButton>;

export const Primary: Story = {
  args: {
    children: <PlusIcon />,
    'aria-label': 'Add item',
    variant: 'primary',
  },
};

export const Secondary: Story = {
  args: {
    children: <PlusIcon />,
    'aria-label': 'Add item',
    variant: 'secondary',
  },
};

export const Danger: Story = {
  args: {
    children: <PlusIcon />,
    'aria-label': 'Delete item',
    variant: 'danger',
  },
};

export const Ghost: Story = {
  args: {
    children: <PlusIcon />,
    'aria-label': 'Add item',
    variant: 'ghost',
  },
};

export const Loading: Story = {
  args: {
    children: <PlusIcon />,
    'aria-label': 'Saving',
    loading: true,
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
      <IconButton size="sm" aria-label="Small">
        <PlusIcon />
      </IconButton>
      <IconButton size="md" aria-label="Medium">
        <PlusIcon />
      </IconButton>
      <IconButton size="lg" aria-label="Large">
        <PlusIcon />
      </IconButton>
    </div>
  ),
};
