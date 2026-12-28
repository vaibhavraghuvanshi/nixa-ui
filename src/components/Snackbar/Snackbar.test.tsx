import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Snackbar } from './Snackbar';
import { SnackbarProvider } from './SnackbarProvider';
import { useSnackbar } from './useSnackbar';

describe('Snackbar', () => {
  it('does not render when closed', () => {
    render(<Snackbar open={false} onClose={() => undefined} message="Hidden" />);
    expect(screen.queryByText('Hidden')).not.toBeInTheDocument();
  });

  it('renders message when open', () => {
    render(<Snackbar open onClose={() => undefined} message="Visible" />);
    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(screen.getByText('Visible')).toBeInTheDocument();
  });

  it('forwards ref', () => {
    const ref = createRef<HTMLDivElement>();
    render(<Snackbar ref={ref} open onClose={() => undefined} message="Ref" />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });

  it('calls onClose from close button', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<Snackbar open onClose={onClose} message="Close me" />);
    await user.click(screen.getByRole('button', { name: 'Close snackbar' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('auto-hides after duration', async () => {
    vi.useFakeTimers();
    const onClose = vi.fn();
    render(<Snackbar open onClose={onClose} message="Auto hide" duration={3000} />);

    act(() => {
      vi.advanceTimersByTime(3000);
    });

    expect(onClose).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });
});

function SnackbarTrigger() {
  const { show } = useSnackbar();
  return (
    <button type="button" onClick={() => show({ message: 'From provider' })}>
      Show
    </button>
  );
}

describe('SnackbarProvider', () => {
  it('shows snackbar via useSnackbar', async () => {
    render(
      <SnackbarProvider>
        <SnackbarTrigger />
      </SnackbarProvider>,
    );

    await userEvent.click(screen.getByRole('button', { name: 'Show' }));

    await waitFor(() => {
      expect(screen.getByText('From provider')).toBeInTheDocument();
    });
  });

  it('throws when useSnackbar is used outside provider', () => {
    expect(() => render(<SnackbarTrigger />)).toThrow(
      'useSnackbar must be used within a SnackbarProvider',
    );
  });
});
