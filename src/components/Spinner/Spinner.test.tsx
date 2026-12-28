import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Spinner } from './Spinner';

describe('Spinner', () => {
  it('renders with status role and polite live region', () => {
    render(<Spinner label="Loading content" />);
    const status = screen.getByRole('status');
    expect(status).toHaveAttribute('aria-live', 'polite');
    expect(screen.getByText('Loading content')).toHaveClass(/srOnly/);
  });

  it('shows visible label when labelVisible is true', () => {
    render(<Spinner label="Please wait" labelVisible />);
    expect(screen.getByText('Please wait')).toHaveClass(/label/);
  });

  it('forwards ref', () => {
    const ref = createRef<HTMLSpanElement>();
    render(<Spinner ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
  });

  it('applies size and color classes', () => {
    render(<Spinner size="lg" color="secondary" data-testid="spinner" />);
    const root = screen.getByTestId('spinner');
    expect(root.querySelector('[aria-hidden="true"]')?.className).toMatch(/lg/);
    expect(root.querySelector('[aria-hidden="true"]')?.className).toMatch(/secondary/);
  });
});
