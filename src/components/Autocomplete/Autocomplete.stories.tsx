import type { Meta, StoryObj } from '@storybook/react-vite';
import { Autocomplete } from './Autocomplete';

const options = ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry'];

const meta: Meta<typeof Autocomplete> = {
  title: 'Components/Forms/Autocomplete',
  component: Autocomplete,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Autocomplete>;

export const Default: Story = {
  args: {
    label: 'Fruit',
    options,
    placeholder: 'Search fruits...',
  },
};

export const WithObjectOptions: Story = {
  args: {
    label: 'Country',
    options: [
      { value: 'us', label: 'United States' },
      { value: 'uk', label: 'United Kingdom' },
      { value: 'ca', label: 'Canada' },
    ],
  },
};

export const WithError: Story = {
  args: {
    label: 'Fruit',
    options,
    error: 'Please select a valid fruit.',
  },
};
