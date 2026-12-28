import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ErrorMessage } from './ErrorMessage';

describe('ErrorMessage', () => {
  it('renders error text with alert role', () => {
    render(<ErrorMessage>Invalid value</ErrorMessage>);
    expect(screen.getByRole('alert')).toHaveTextContent('Invalid value');
  });

  it('supports id attribute', () => {
    render(<ErrorMessage id="error-id">Error</ErrorMessage>);
    expect(screen.getByRole('alert')).toHaveAttribute('id', 'error-id');
  });
});
