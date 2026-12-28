import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon } from './Icon';

const SampleIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 15h-2v-2h2v2Zm0-4h-2V7h2v6Z" />
  </svg>
);

const meta: Meta<typeof Icon> = {
  title: 'Components/Foundation/Icon',
  component: Icon,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Icon>;

export const Medium: Story = {
  args: {
    size: 'md',
    children: <SampleIcon />,
  },
};

export const WithLabel: Story = {
  args: {
    size: 'lg',
    label: 'Info',
    color: 'info',
    children: <SampleIcon />,
  },
};

export const CustomSize: Story = {
  args: {
    size: 32,
    color: 'success',
    children: <SampleIcon />,
  },
};
