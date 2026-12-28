import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Select } from './Select';

const options = [
  { value: 'a', label: 'Option A' },
  { value: 'b', label: 'Option B' },
];

describe('Select', () => {
  it('renders labeled select with options', () => {
    render(<Select label="Choice" options={options} />);
    expect(screen.getByLabelText('Choice')).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Option A' })).toBeInTheDocument();
  });

  it('renders placeholder option', () => {
    render(<Select label="Choice" options={options} placeholder="Pick one" />);
    expect(screen.getByRole('option', { name: 'Pick one' })).toBeInTheDocument();
  });

  it('shows error message', () => {
    render(<Select label="Choice" options={options} error="Required" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Required');
  });
});
