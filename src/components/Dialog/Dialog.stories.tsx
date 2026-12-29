import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { Dialog, DialogConfirmFooter } from './Dialog';

const meta: Meta<typeof Dialog> = {
  title: 'Components/Feedback/Dialog',
  component: Dialog,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<typeof Dialog>;

function ConfirmDialogDemo() {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ padding: '2rem' }}>
      <Button variant="danger" onClick={() => setOpen(true)}>
        Delete item
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Delete item?"
        footer={
          <DialogConfirmFooter
            destructive
            onCancel={() => setOpen(false)}
            onConfirm={() => setOpen(false)}
            confirmLabel="Delete"
          />
        }
      >
        <p style={{ margin: 0 }}>
          This action cannot be undone. The item will be permanently removed.
        </p>
      </Dialog>
    </div>
  );
}

export const Confirm: Story = {
  render: () => <ConfirmDialogDemo />,
};

export const Open: Story = {
  // Covers the page, so the docs show it in a frame
  parameters: { docs: { story: { inline: false, height: '22rem' } } },
  args: {
    open: true,
    onClose: () => undefined,
    title: 'Confirm changes',
    children: 'Do you want to save your changes before leaving?',
    footer: <DialogConfirmFooter onCancel={() => undefined} onConfirm={() => undefined} />,
  },
};
