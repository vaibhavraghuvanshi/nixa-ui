import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Stepper } from './Stepper';

const meta: Meta<typeof Stepper> = {
  title: 'Components/Navigation/Stepper',
  component: Stepper,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof Stepper>;

const steps = [
  { title: 'Account', description: 'Email and password' },
  { title: 'Workspace', description: 'Name and team' },
  { title: 'Billing', description: 'Plan and card' },
];

export const Default: Story = { args: { steps, activeStep: 1 } };

export const Vertical: Story = { args: { steps, activeStep: 1, orientation: 'vertical' } };

export const WithError: Story = {
  args: {
    steps: [steps[0], { ...steps[1], error: true, description: 'That name is taken' }, steps[2]],
    activeStep: 1,
  },
};

/** Let people go back to earlier steps. */
export const Clickable: Story = {
  render: function ClickableStory() {
    const [active, setActive] = useState(2);
    return (
      <Stepper
        activeStep={active}
        onStepClick={setActive}
        steps={steps.map((step, index) => ({ ...step, disabled: index > active }))}
      />
    );
  },
};
