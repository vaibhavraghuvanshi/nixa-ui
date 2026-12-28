import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { ToggleButton } from './ToggleButton';

const meta: Meta<typeof ToggleButton> = {
  title: 'Components/Buttons/ToggleButton',
  component: ToggleButton,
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
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof ToggleButton>;

export const Uncontrolled: Story = {
  args: {
    children: 'Toggle me',
    defaultPressed: false,
  },
};

export const Controlled: Story = {
  render: function ControlledExample() {
    const [pressed, setPressed] = useState(false);
    return (
      <ToggleButton pressed={pressed} onPressedChange={setPressed}>
        {pressed ? 'On' : 'Off'}
      </ToggleButton>
    );
  },
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
      <ToggleButton variant="primary" defaultPressed>
        Primary
      </ToggleButton>
      <ToggleButton variant="secondary" defaultPressed>
        Secondary
      </ToggleButton>
      <ToggleButton variant="danger" defaultPressed>
        Danger
      </ToggleButton>
      <ToggleButton variant="ghost" defaultPressed>
        Ghost
      </ToggleButton>
    </div>
  ),
};

export const Disabled: Story = {
  args: {
    children: 'Disabled',
    disabled: true,
    defaultPressed: true,
  },
};
