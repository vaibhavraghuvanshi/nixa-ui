import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Alert } from './Alert';

const meta: Meta<typeof Alert> = {
  title: 'Components/Feedback/Alert',
  component: Alert,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Alert>;

export const Info: Story = {
  args: {
    variant: 'info',
    title: 'Information',
    children: 'Your profile has been updated successfully.',
  },
};

export const Success: Story = {
  args: {
    variant: 'success',
    title: 'Success',
    children: 'Changes saved.',
  },
};

export const Warning: Story = {
  args: {
    variant: 'warning',
    title: 'Warning',
    children: 'Your session will expire in 5 minutes.',
  },
};

export const Danger: Story = {
  args: {
    variant: 'danger',
    title: 'Error',
    children: 'Something went wrong. Please try again.',
  },
};

export const Dismissible: Story = {
  render: function DismissibleExample() {
    const [visible, setVisible] = useState(true);
    if (!visible) {
      return (
        <button type="button" onClick={() => setVisible(true)}>
          Show alert
        </button>
      );
    }
    return (
      <Alert variant="info" title="Dismissible" onClose={() => setVisible(false)}>
        Click the close button to dismiss this alert.
      </Alert>
    );
  },
};

export const WithoutTitle: Story = {
  args: {
    variant: 'info',
    children: 'A simple inline alert without a title.',
  },
};
