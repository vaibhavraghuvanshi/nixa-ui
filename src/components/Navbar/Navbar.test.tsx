import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Navbar } from './Navbar';

describe('Navbar', () => {
  it('renders brand and children', () => {
    render(
      <Navbar brand="Nixa UI">
        <a href="/docs">Docs</a>
      </Navbar>,
    );
    expect(screen.getByText('Nixa UI')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Docs' })).toBeInTheDocument();
  });

  it('forwards ref to the header element', () => {
    const ref = createRef<HTMLElement>();
    render(<Navbar ref={ref} brand="Brand" />);
    expect(ref.current).toBeInstanceOf(HTMLElement);
    expect(ref.current?.tagName).toBe('HEADER');
  });

  it('applies sticky and bordered classes', () => {
    render(
      <Navbar brand="Brand" sticky bordered data-testid="navbar">
        Links
      </Navbar>,
    );
    expect(screen.getByTestId('navbar')).toHaveClass(/sticky/);
    expect(screen.getByTestId('navbar')).toHaveClass(/bordered/);
  });
});
