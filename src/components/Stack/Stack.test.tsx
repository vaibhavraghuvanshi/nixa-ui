import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Stack } from './Stack';

describe('Stack', () => {
  it('renders children', () => {
    render(
      <Stack>
        <span>One</span>
        <span>Two</span>
      </Stack>,
    );
    expect(screen.getByText('One')).toBeInTheDocument();
    expect(screen.getByText('Two')).toBeInTheDocument();
  });

  it('forwards ref', () => {
    const ref = createRef<HTMLDivElement>();
    render(<Stack ref={ref}>Ref</Stack>);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });

  it('renders dividers between children when dividers is true', () => {
    const { container } = render(
      <Stack dividers>
        <span>One</span>
        <span>Two</span>
        <span>Three</span>
      </Stack>,
    );
    expect(container.querySelectorAll('hr')).toHaveLength(2);
  });
});
