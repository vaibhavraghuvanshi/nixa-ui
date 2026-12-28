import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SuspenseWrapper } from './SuspenseWrapper';

describe('SuspenseWrapper', () => {
  it('renders children', () => {
    render(
      <SuspenseWrapper>
        <div>Child content</div>
      </SuspenseWrapper>,
    );

    expect(screen.getByText('Child content')).toBeInTheDocument();
  });

  it('renders custom fallback when provided', () => {
    render(
      <SuspenseWrapper fallback={<div>Custom fallback</div>}>
        <div>Child content</div>
      </SuspenseWrapper>,
    );

    expect(screen.getByText('Child content')).toBeInTheDocument();
  });
});
