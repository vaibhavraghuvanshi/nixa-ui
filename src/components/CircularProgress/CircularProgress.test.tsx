import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { CircularProgress } from './CircularProgress';

describe('CircularProgress', () => {
  it('renders determinate progress', () => {
    render(<CircularProgress value={50} label="Progress" />);
    const bar = screen.getByRole('progressbar', { name: 'Progress' });
    expect(bar).toHaveAttribute('aria-valuenow', '50');
  });

  it('renders indeterminate without aria-valuenow', () => {
    render(<CircularProgress indeterminate label="Loading" />);
    const bar = screen.getByRole('progressbar', { name: 'Loading' });
    expect(bar).not.toHaveAttribute('aria-valuenow');
  });

  it('forwards ref', () => {
    const ref = createRef<HTMLDivElement>();
    render(<CircularProgress ref={ref} value={10} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
