import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Container } from './Container';

describe('Container', () => {
  it('renders children', () => {
    render(<Container>Content</Container>);
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('forwards ref', () => {
    const ref = createRef<HTMLDivElement>();
    render(<Container ref={ref}>Ref</Container>);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });

  it('applies centered class by default', () => {
    const { container } = render(<Container>Centered</Container>);
    expect(container.firstChild).toHaveClass(/centered/);
  });
});
