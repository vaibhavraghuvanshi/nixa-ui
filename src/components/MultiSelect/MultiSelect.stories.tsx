import type { Meta, StoryObj } from '@storybook/react-vite';
import { MultiSelect } from './MultiSelect';

const options = [
  { value: 'js', label: 'JavaScript' },
  { value: 'ts', label: 'TypeScript' },
  { value: 'py', label: 'Python' },
  { value: 'go', label: 'Go' },
];

const meta: Meta<typeof MultiSelect> = {
  title: 'Components/Forms/MultiSelect',
  component: MultiSelect,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof MultiSelect>;

export const Default: Story = {
  args: {
    label: 'Languages',
    options,
    placeholder: 'Select languages',
  },
};

export const WithSelection: Story = {
  args: {
    label: 'Languages',
    options,
    defaultValue: ['js', 'ts'],
  },
};

export const WithError: Story = {
  args: {
    label: 'Languages',
    options,
    error: 'Select at least one language.',
  },
};
