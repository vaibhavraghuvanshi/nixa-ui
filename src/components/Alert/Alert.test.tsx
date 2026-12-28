import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Alert } from './Alert';

describe('Alert', () => {
  it('renders with role alert', () => {
    render(<Alert title="Notice">Message body</Alert>);
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText('Notice')).toBeInTheDocument();
    expect(screen.getByText('Message body')).toBeInTheDocument();
  });

  it('applies variant class', () => {
    render(<Alert variant="danger">Error</Alert>);
    expect(screen.getByRole('alert').className).toMatch(/danger/);
  });

  it('forwards ref', () => {
    const ref = createRef<HTMLDivElement>();
    render(<Alert ref={ref}>Body</Alert>);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });

  it('calls onClose when dismiss button is clicked', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<Alert onClose={onClose}>Dismiss me</Alert>);
    await user.click(screen.getByRole('button', { name: 'Dismiss alert' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('renders custom icon', () => {
    render(<Alert icon="★">Custom icon</Alert>);
    expect(screen.getByText('★')).toBeInTheDocument();
  });
});
