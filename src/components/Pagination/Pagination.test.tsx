import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Pagination, getPaginationRange } from './Pagination';

describe('Pagination', () => {
  it('renders page buttons with current page marked', () => {
    render(<Pagination page={2} pageCount={5} onPageChange={() => undefined} />);
    expect(screen.getByRole('navigation', { name: 'Pagination' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Go to page 2' })).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  it('calls onPageChange when a page is clicked', async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();
    render(<Pagination page={1} pageCount={5} onPageChange={onPageChange} />);
    await user.click(screen.getByRole('button', { name: 'Go to page 3' }));
    expect(onPageChange).toHaveBeenCalledWith(3);
  });

  it('disables prev on first page and next on last page', () => {
    const { rerender } = render(
      <Pagination page={1} pageCount={5} onPageChange={() => undefined} />,
    );
    expect(screen.getByRole('button', { name: 'Go to previous page' })).toBeDisabled();
    rerender(<Pagination page={5} pageCount={5} onPageChange={() => undefined} />);
    expect(screen.getByRole('button', { name: 'Go to next page' })).toBeDisabled();
  });

  it('forwards ref to nav element', () => {
    const ref = createRef<HTMLElement>();
    render(<Pagination ref={ref} page={1} pageCount={3} onPageChange={() => undefined} />);
    expect(ref.current?.tagName).toBe('NAV');
  });
});

describe('getPaginationRange', () => {
  it('returns ellipsis for large page counts', () => {
    expect(getPaginationRange(5, 10, 1)).toEqual([1, 'ellipsis', 4, 5, 6, 'ellipsis', 10]);
  });
});
