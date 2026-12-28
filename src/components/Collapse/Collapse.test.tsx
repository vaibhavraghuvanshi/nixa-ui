import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Collapse } from './Collapse';

describe('Collapse', () => {
  it('renders children when open', () => {
    render(
      <Collapse open>
        <div>Visible content</div>
      </Collapse>,
    );
    expect(screen.getByText('Visible content')).toBeInTheDocument();
  });

  it('forwards ref', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Collapse ref={ref} open={false}>
        Hidden
      </Collapse>,
    );
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
