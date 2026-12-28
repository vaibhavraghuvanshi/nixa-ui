import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Divider } from './Divider';

describe('Divider', () => {
  it('renders horizontal hr by default', () => {
    const { container } = render(<Divider />);
    expect(container.querySelector('hr')).toBeInTheDocument();
  });

  it('forwards ref to hr', () => {
    const ref = createRef<HTMLHRElement>();
    render(<Divider ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLHRElement);
  });

  it('renders vertical separator with role', () => {
    render(<Divider orientation="vertical" data-testid="divider" />);
    const divider = screen.getByTestId('divider');
    expect(divider.tagName).toBe('DIV');
    expect(divider).toHaveAttribute('role', 'separator');
  });

  it('renders label between lines', () => {
    render(<Divider label="Section" />);
    expect(screen.getByText('Section')).toBeInTheDocument();
  });
});
