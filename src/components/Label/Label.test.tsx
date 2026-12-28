import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Label } from './Label';

describe('Label', () => {
  it('renders label text', () => {
    render(<Label htmlFor="field">Username</Label>);
    expect(screen.getByText('Username')).toBeInTheDocument();
  });

  it('associates with htmlFor', () => {
    render(<Label htmlFor="field">Username</Label>);
    expect(screen.getByText('Username')).toHaveAttribute('for', 'field');
  });

  it('shows required asterisk when required', () => {
    render(<Label required>Email</Label>);
    expect(screen.getByText('*')).toBeInTheDocument();
  });
});
