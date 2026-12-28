import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { Avatar, getInitials } from './Avatar';

describe('Avatar', () => {
  it('renders initials from name', () => {
    render(<Avatar name="Jane Doe" />);
    expect(screen.getByText('JD')).toBeInTheDocument();
  });

  it('falls back to initials on image error', () => {
    const { container } = render(<Avatar src="/broken.png" name="John Smith" alt="John" />);
    const image = container.querySelector('img');
    expect(image).toBeTruthy();
    fireEvent.error(image!);
    expect(screen.getByText('JS')).toBeInTheDocument();
  });

  it('forwards ref', () => {
    const ref = createRef<HTMLSpanElement>();
    render(<Avatar ref={ref} name="Test User" />);
    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
  });

  it('getInitials handles single name', () => {
    expect(getInitials('Alice')).toBe('AL');
  });
});
