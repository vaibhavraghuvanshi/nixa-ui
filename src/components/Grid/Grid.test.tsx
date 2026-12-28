import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Grid } from './Grid';

describe('Grid', () => {
  it('renders children', () => {
    render(<Grid>Content</Grid>);
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('forwards ref', () => {
    const ref = createRef<HTMLDivElement>();
    render(<Grid ref={ref}>Ref</Grid>);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });

  it('sets gridTemplateColumns from numeric columns', () => {
    render(
      <Grid columns={3} data-testid="grid">
        Cell
      </Grid>,
    );
    expect(screen.getByTestId('grid')).toHaveStyle({ gridTemplateColumns: 'repeat(3, 1fr)' });
  });
});
