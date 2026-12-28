import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Heading } from './Heading';

describe('Heading', () => {
  it('renders children', () => {
    render(<Heading>Title</Heading>);
    expect(screen.getByText('Title')).toBeInTheDocument();
  });

  it('forwards ref', () => {
    const ref = createRef<HTMLHeadingElement>();
    render(<Heading ref={ref}>Ref</Heading>);
    expect(ref.current).toBeInstanceOf(HTMLHeadingElement);
  });

  it('infers size from heading level', () => {
    render(<Heading as="h1">Large</Heading>);
    expect(screen.getByText('Large')).toHaveClass(/xl3/);
  });
});
