import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Chip } from './Chip';

describe('Chip', () => {
  it('renders children', () => {
    render(<Chip>Filter</Chip>);
    expect(screen.getByText('Filter')).toBeInTheDocument();
  });

  it('calls onRemove when remove button is clicked', async () => {
    const onRemove = vi.fn();
    render(<Chip onRemove={onRemove}>Tag</Chip>);
    await userEvent.click(screen.getByRole('button', { name: 'Remove' }));
    expect(onRemove).toHaveBeenCalledOnce();
  });

  it('forwards ref', () => {
    const ref = createRef<HTMLSpanElement>();
    render(<Chip ref={ref}>Chip</Chip>);
    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
  });
});
