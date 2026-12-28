import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Text } from './Text';

describe('Text', () => {
  it('renders children', () => {
    render(<Text>Content</Text>);
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('forwards ref', () => {
    const ref = createRef<HTMLParagraphElement>();
    render(<Text ref={ref}>Ref</Text>);
    expect(ref.current).toBeInstanceOf(HTMLParagraphElement);
  });

  it('applies truncate class', () => {
    render(<Text truncate>Long text</Text>);
    expect(screen.getByText('Long text')).toHaveClass(/truncate/);
  });
});
