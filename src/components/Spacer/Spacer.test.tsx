import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { Spacer } from './Spacer';

describe('Spacer', () => {
  it('renders with aria-hidden', () => {
    const { container } = render(<Spacer />);
    expect(container.firstChild).toHaveAttribute('aria-hidden', 'true');
  });

  it('forwards ref', () => {
    const ref = createRef<HTMLDivElement>();
    render(<Spacer ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });

  it('applies grow flex style', () => {
    const { container } = render(<Spacer grow />);
    expect(container.firstChild).toHaveClass(/grow/);
  });
});
