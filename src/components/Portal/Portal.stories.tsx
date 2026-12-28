import type { Meta, StoryObj } from '@storybook/react-vite';
import { Portal } from './Portal';

const meta: Meta<typeof Portal> = {
  title: 'Components/Utilities/Portal',
  component: Portal,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Portal>;

export const Default: Story = {
  render: () => (
    <Portal>
      <div
        style={{
          position: 'fixed',
          bottom: '1rem',
          left: '1rem',
          padding: '0.75rem 1rem',
          background: 'var(--nixa-color-surface)',
          border: '1px solid var(--nixa-color-border)',
          borderRadius: '0.5rem',
          boxShadow: 'var(--nixa-shadow-md)',
        }}
      >
        Portaled content
      </div>
    </Portal>
  ),
};
