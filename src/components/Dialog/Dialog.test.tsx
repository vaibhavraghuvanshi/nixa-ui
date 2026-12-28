import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Dialog, DialogConfirmFooter } from './Dialog';

describe('Dialog', () => {
  it('renders as a modal dialog when open', () => {
    render(
      <Dialog open onClose={() => undefined} title="Confirm">
        Are you sure?
      </Dialog>,
    );
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Confirm')).toBeInTheDocument();
    expect(screen.getByText('Are you sure?')).toBeInTheDocument();
  });

  it('forwards ref to the dialog element', () => {
    const ref = createRef<HTMLDialogElement>();
    render(
      <Dialog ref={ref} open onClose={() => undefined} title="Ref">
        Body
      </Dialog>,
    );
    expect(ref.current).toBeInstanceOf(HTMLDialogElement);
  });
});

describe('DialogConfirmFooter', () => {
  it('calls cancel and confirm handlers', async () => {
    const user = userEvent.setup();
    const onCancel = vi.fn();
    const onConfirm = vi.fn();

    render(<DialogConfirmFooter onCancel={onCancel} onConfirm={onConfirm} />);

    await user.click(screen.getByRole('button', { name: 'Cancel' }));
    await user.click(screen.getByRole('button', { name: 'Confirm' }));

    expect(onCancel).toHaveBeenCalledTimes(1);
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it('renders destructive confirm button', () => {
    render(
      <DialogConfirmFooter
        destructive
        onCancel={() => undefined}
        onConfirm={() => undefined}
        confirmLabel="Delete"
      />,
    );
    expect(screen.getByRole('button', { name: 'Delete' })).toBeInTheDocument();
  });
});
