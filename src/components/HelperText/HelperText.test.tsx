import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { HelperText } from './HelperText';

describe('HelperText', () => {
  it('renders hint text', () => {
    render(<HelperText>Enter your username</HelperText>);
    expect(screen.getByText('Enter your username')).toBeInTheDocument();
  });

  it('supports id attribute', () => {
    render(<HelperText id="hint-id">Hint</HelperText>);
    expect(screen.getByText('Hint')).toHaveAttribute('id', 'hint-id');
  });
});
