import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Toast } from './Toast';
import { ToastProvider } from './ToastProvider';
import { useToast } from './useToast';

describe('Toast', () => {
  it('renders title and description', () => {
    render(<Toast title="Saved" description="Changes applied." variant="success" />);
    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(screen.getByText('Saved')).toBeInTheDocument();
    expect(screen.getByText('Changes applied.')).toBeInTheDocument();
  });

  it('forwards ref', () => {
    const ref = createRef<HTMLDivElement>();
    render(<Toast ref={ref} title="Toast" />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });

  it('calls onDismiss when dismiss button is clicked', async () => {
    const user = userEvent.setup();
    const onDismiss = vi.fn();
    render(<Toast title="Dismiss" onDismiss={onDismiss} />);
    await user.click(screen.getByRole('button', { name: 'Dismiss toast' }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });
});

function ToastTrigger() {
  const { toast } = useToast();
  return (
    <button type="button" onClick={() => toast({ title: 'Hello', description: 'World' })}>
      Show
    </button>
  );
}

describe('ToastProvider', () => {
  it('shows and auto-dismisses toasts', () => {
    vi.useFakeTimers();
    render(
      <ToastProvider>
        <ToastTrigger />
      </ToastProvider>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Show' }));
    expect(screen.getByText('Hello')).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(4000);
    });

    expect(screen.queryByText('Hello')).not.toBeInTheDocument();

    vi.useRealTimers();
  });

  it('throws when useToast is used outside provider', () => {
    expect(() => render(<ToastTrigger />)).toThrow('useToast must be used within a ToastProvider');
  });
});
