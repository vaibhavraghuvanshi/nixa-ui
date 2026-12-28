import type { Meta, StoryObj } from '@storybook/react-vite';
import { LoadingButton } from './LoadingButton';

const meta: Meta<typeof LoadingButton> = {
  title: 'Components/Buttons/LoadingButton',
  component: LoadingButton,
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
type Story = StoryObj<typeof LoadingButton>;

export const Default: Story = {
  args: {
    children: 'Save',
  },
};

export const Loading: Story = {
  args: {
    children: 'Saving…',
    loading: true,
  },
};

export const WithIcons: Story = {
  args: {
    children: 'Upload',
    loading: true,
    leftIcon: (
      <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 16V4M12 4l-4 4M12 4l4 4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
};
