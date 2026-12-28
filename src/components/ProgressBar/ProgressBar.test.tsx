import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ProgressBar } from './ProgressBar';

describe('ProgressBar', () => {
  it('renders with progressbar role and aria attributes', () => {
    render(<ProgressBar value={40} max={100} label="Loading" />);
    const bar = screen.getByRole('progressbar', { name: 'Loading' });
    expect(bar).toHaveAttribute('aria-valuenow', '40');
    expect(bar).toHaveAttribute('aria-valuemax', '100');
  });

  it('forwards ref', () => {
    const ref = createRef<HTMLDivElement>();
    render(<ProgressBar ref={ref} value={10} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
