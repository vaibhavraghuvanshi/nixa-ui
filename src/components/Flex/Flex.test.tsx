import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Flex } from './Flex';

describe('Flex', () => {
  it('renders children', () => {
    render(<Flex>Content</Flex>);
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('forwards ref', () => {
    const ref = createRef<HTMLDivElement>();
    render(<Flex ref={ref}>Ref</Flex>);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });

  it('applies flex direction via inline style', () => {
    render(
      <Flex direction="column" data-testid="flex">
        Column
      </Flex>,
    );
    expect(screen.getByTestId('flex')).toHaveStyle({ flexDirection: 'column' });
  });
});
