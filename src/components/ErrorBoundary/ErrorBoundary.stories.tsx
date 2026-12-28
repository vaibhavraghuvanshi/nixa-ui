import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { ErrorBoundary } from './ErrorBoundary';

const meta: Meta<typeof ErrorBoundary> = {
  title: 'Components/Utilities/ErrorBoundary',
  component: ErrorBoundary,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ErrorBoundary>;

function BuggyCounter() {
  const [count, setCount] = useState(0);

  if (count > 2) {
    throw new Error('Counter exceeded safe limit');
  }

  return (
    <button type="button" onClick={() => setCount((value) => value + 1)}>
      Increment ({count})
    </button>
  );
}

export const Default: Story = {
  render: () => (
    <ErrorBoundary>
      <BuggyCounter />
    </ErrorBoundary>
  ),
};

export const CustomFallback: Story = {
  render: () => (
    <ErrorBoundary
      fallback={(error, reset) => (
        <div>
          <p>Custom error: {error.message}</p>
          <button type="button" onClick={reset}>
            Reset
          </button>
        </div>
      )}
    >
      <BuggyCounter />
    </ErrorBoundary>
  ),
};
