import type { Meta, StoryObj } from '@storybook/react-vite';
import { SearchInput } from './SearchInput';

const meta: Meta<typeof SearchInput> = {
  title: 'Components/Forms/SearchInput',
  component: SearchInput,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof SearchInput>;

export const Default: Story = {
  args: {
    label: 'Search',
    placeholder: 'Search...',
  },
};

export const WithValue: Story = {
  args: {
    label: 'Search',
    defaultValue: 'react',
  },
};

export const WithError: Story = {
  args: {
    label: 'Search',
    error: 'Query too short.',
  },
};
