import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Modal } from './Modal';

describe('Modal', () => {
  it('does not render when closed', () => {
    render(
      <Modal open={false} onClose={() => undefined} title="Hidden">
        Content
      </Modal>,
    );
    expect(screen.queryByText('Content')).not.toBeInTheDocument();
  });

  it('renders title and children when open', () => {
    render(
      <Modal open onClose={() => undefined} title="Confirm action">
        Are you sure?
      </Modal>,
    );
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Confirm action')).toBeInTheDocument();
    expect(screen.getByText('Are you sure?')).toBeInTheDocument();
  });

  it('forwards ref to the dialog element', () => {
    const ref = createRef<HTMLDialogElement>();
    render(
      <Modal ref={ref} open onClose={() => undefined} title="Ref modal">
        Body
      </Modal>,
    );
    expect(ref.current).toBeInstanceOf(HTMLDialogElement);
  });

  it('spreads native HTML attributes onto the dialog', () => {
    render(
      <Modal open onClose={() => undefined} title="Attrs" data-testid="modal-dialog">
        Body
      </Modal>,
    );
    expect(screen.getByTestId('modal-dialog').tagName).toBe('DIALOG');
  });

  it('calls onClose when the close button is clicked', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(
      <Modal open onClose={onClose} title="Closeable">
        Body
      </Modal>,
    );
    await user.click(screen.getByRole('button', { name: 'Close modal' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when Escape is pressed', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(
      <Modal open onClose={onClose} title="Escapable">
        Body
      </Modal>,
    );
    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
