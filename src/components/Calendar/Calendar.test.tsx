import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { Calendar } from './Calendar';

describe('Calendar', () => {
  it('renders month grid', () => {
    render(<Calendar defaultMonth={new Date(2026, 6, 1)} />);
    expect(screen.getByText('July 2026')).toBeInTheDocument();
    expect(screen.getByRole('grid')).toBeInTheDocument();
  });

  it('navigates to previous and next month', () => {
    render(<Calendar defaultMonth={new Date(2026, 6, 1)} />);
    fireEvent.click(screen.getByLabelText('Next month'));
    expect(screen.getByText('August 2026')).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText('Previous month'));
    expect(screen.getByText('July 2026')).toBeInTheDocument();
  });

  it('calls onChange when day selected', () => {
    const onChange = vi.fn();
    render(<Calendar defaultMonth={new Date(2026, 6, 1)} onChange={onChange} />);
    fireEvent.click(screen.getByRole('gridcell', { name: 'Wednesday, July 15, 2026' }));
    expect(onChange).toHaveBeenCalled();
    const selected = onChange.mock.calls[0][0] as Date;
    expect(selected.getDate()).toBe(15);
    expect(selected.getMonth()).toBe(6);
  });

  it('forwards ref', () => {
    const ref = createRef<HTMLDivElement>();
    render(<Calendar ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
