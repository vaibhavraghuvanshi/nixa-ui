import type { Meta, StoryObj } from '@storybook/react-vite';
import { Slider } from './Slider';

const meta: Meta<typeof Slider> = {
  title: 'Components/Forms/Slider',
  component: Slider,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ width: 320, maxWidth: '100%' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Slider>;

export const Default: Story = { args: { label: 'Volume', defaultValue: 40, showValue: true } };

export const FormattedValue: Story = {
  args: {
    label: 'Budget',
    min: 0,
    max: 5000,
    step: 50,
    defaultValue: 1200,
    showValue: true,
    formatValue: (value) => `$${value.toLocaleString('en-US')}`,
  },
};

export const Marks: Story = {
  args: {
    label: 'Quality',
    min: 1,
    max: 3,
    defaultValue: 2,
    marks: [
      { value: 1, label: 'Draft' },
      { value: 2, label: 'Good' },
      { value: 3, label: 'Best' },
    ],
    formatValue: (value) => ['Draft', 'Good', 'Best'][value - 1],
  },
};

export const Small: Story = { args: { label: 'Opacity', size: 'sm', defaultValue: 75 } };

export const Disabled: Story = { args: { label: 'Volume', disabled: true, defaultValue: 30 } };
