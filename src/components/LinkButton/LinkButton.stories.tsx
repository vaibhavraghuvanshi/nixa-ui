import type { Meta, StoryObj } from '@storybook/react-vite';
import { LinkButton } from './LinkButton';

const meta: Meta<typeof LinkButton> = {
  title: 'Components/Buttons/LinkButton',
  component: LinkButton,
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
    fullWidth: { control: 'boolean' },
    disabled: { control: 'boolean' },
    external: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof LinkButton>;

export const Primary: Story = {
  args: {
    href: '#',
    children: 'Primary link',
    variant: 'primary',
  },
};

export const Secondary: Story = {
  args: {
    href: '#',
    children: 'Secondary link',
    variant: 'secondary',
  },
};

export const External: Story = {
  args: {
    href: 'https://example.com',
    children: 'External link',
    external: true,
  },
};

export const WithIcons: Story = {
  args: {
    href: '#',
    children: 'Download',
    leftIcon: (
      <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 4v12M12 16l-4-4M12 16l4-4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
};

export const Disabled: Story = {
  args: {
    href: '#',
    children: 'Disabled link',
    disabled: true,
  },
};

export const FullWidth: Story = {
  args: {
    href: '#',
    children: 'Full width link',
    fullWidth: true,
  },
  parameters: {
    layout: 'padded',
  },
};
