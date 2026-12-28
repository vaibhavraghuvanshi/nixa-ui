import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Box } from './Box';

describe('Box', () => {
  it('renders children', () => {
    render(<Box>Content</Box>);
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('forwards ref', () => {
    const ref = createRef<HTMLDivElement>();
    render(<Box ref={ref}>Ref</Box>);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });

  it('renders as a custom element', () => {
    render(
      <Box as="section" data-testid="section-box">
        Section
      </Box>,
    );
    expect(screen.getByTestId('section-box').tagName).toBe('SECTION');
  });
});
