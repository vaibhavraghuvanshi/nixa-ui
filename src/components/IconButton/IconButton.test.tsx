import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { IconButton } from './IconButton';

const TestIcon = () => <span data-testid="icon">+</span>;

describe('IconButton', () => {
  it('renders with aria-label', () => {
    render(
      <IconButton aria-label="Add item">
        <TestIcon />
      </IconButton>,
    );
    expect(screen.getByRole('button', { name: 'Add item' })).toBeInTheDocument();
  });

  it('forwards ref to the underlying button element', () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <IconButton ref={ref} aria-label="Add">
        <TestIcon />
      </IconButton>,
    );
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <IconButton aria-label="Add" onClick={onClick}>
        <TestIcon />
      </IconButton>,
    );
    await user.click(screen.getByRole('button', { name: 'Add' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('is disabled when loading', () => {
    render(
      <IconButton aria-label="Saving" loading>
        <TestIcon />
      </IconButton>,
    );
    expect(screen.getByRole('button', { name: 'Saving' })).toBeDisabled();
    expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true');
  });

  it('is disabled when disabled prop is set', () => {
    render(
      <IconButton aria-label="Disabled" disabled>
        <TestIcon />
      </IconButton>,
    );
    expect(screen.getByRole('button', { name: 'Disabled' })).toBeDisabled();
  });
});
