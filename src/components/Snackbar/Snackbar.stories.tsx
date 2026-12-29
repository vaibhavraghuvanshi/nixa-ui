import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { Snackbar } from './Snackbar';
import { SnackbarProvider } from './SnackbarProvider';
import { useSnackbar } from './useSnackbar';

const meta: Meta<typeof Snackbar> = {
  title: 'Components/Feedback/Snackbar',
  component: Snackbar,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<typeof Snackbar>;

export const Open: Story = {
  // Covers the page, so the docs show it in a frame
  parameters: { docs: { story: { inline: false, height: '10rem' } } },
  args: {
    open: true,
    onClose: () => undefined,
    message: 'Item deleted.',
  },
};

export const WithAction: Story = {
  // Covers the page, so the docs show it in a frame
  parameters: { docs: { story: { inline: false, height: '10rem' } } },
  args: {
    open: true,
    onClose: () => undefined,
    message: 'Item deleted.',
    action: (
      <Button variant="ghost" size="sm" style={{ color: 'inherit' }}>
        Undo
      </Button>
    ),
  },
};

function ControlledDemo() {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ padding: '2rem' }}>
      <Button onClick={() => setOpen(true)}>Show snackbar</Button>
      <Snackbar
        open={open}
        onClose={() => setOpen(false)}
        message="Settings saved."
        variant="success"
      />
    </div>
  );
}

export const Controlled: Story = {
  render: () => <ControlledDemo />,
};

function ProviderDemo() {
  const { show } = useSnackbar();

  return (
    <div style={{ padding: '2rem' }}>
      <Button
        onClick={() =>
          show({
            message: 'Message archived.',
            variant: 'info',
            action: (
              <Button variant="ghost" size="sm" style={{ color: 'inherit' }}>
                Undo
              </Button>
            ),
          })
        }
      >
        Show via provider
      </Button>
    </div>
  );
}

export const WithProvider: Story = {
  render: () => (
    <SnackbarProvider>
      <ProviderDemo />
    </SnackbarProvider>
  ),
};
