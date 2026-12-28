import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchInput } from './SearchInput';

describe('SearchInput', () => {
  it('renders search input with icon', () => {
    render(<SearchInput label="Search" />);
    expect(screen.getByLabelText('Search')).toHaveAttribute('type', 'search');
  });

  it('shows clear button when value is present', () => {
    render(<SearchInput label="Search" defaultValue="test" />);
    expect(screen.getByRole('button', { name: 'Clear search' })).toBeInTheDocument();
  });

  it('calls onClear when clear button clicked', async () => {
    const onClear = vi.fn();
    const user = userEvent.setup();
    render(<SearchInput label="Search" defaultValue="test" onClear={onClear} />);
    await user.click(screen.getByRole('button', { name: 'Clear search' }));
    expect(onClear).toHaveBeenCalled();
  });
});
