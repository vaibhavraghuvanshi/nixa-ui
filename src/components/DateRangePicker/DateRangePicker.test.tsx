import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DateRangePicker } from './DateRangePicker';
import type { DateRange } from './DateRangePicker.types';

const july = (day: number) => new Date(2026, 6, day);
const range = (start: number, end: number): DateRange => ({ start: july(start), end: july(end) });
const day = (date: number) =>
  screen.getByRole('gridcell', { name: new RegExp(`July ${date}, 2026`) });
const trigger = () => screen.getByRole('button', { name: /Stay/ });
const selected = () =>
  screen.queryAllByRole('gridcell', { selected: true }).map((cell) => cell.dataset.date);

describe('DateRangePicker', () => {
  it('reports the range once both days are chosen, in order, and submits local dates', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const { container } = render(
      <DateRangePicker
        label="Stay"
        startName="from"
        endName="to"
        defaultValue={range(1, 3)}
        onChange={onChange}
      />,
    );
    await user.click(trigger());
    await user.click(day(18));
    expect(onChange).not.toHaveBeenCalled();
    expect(screen.getByRole('status')).toHaveTextContent('From Jul 18, 2026. Choose the last day.');
    await user.click(day(15));
    expect(onChange).toHaveBeenCalledExactlyOnceWith(range(15, 18));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(trigger()).toHaveFocus();
    expect(trigger()).toHaveTextContent('Jul 15 – 18, 2026');
    const sent = [...container.querySelectorAll<HTMLInputElement>('input[type=hidden]')];
    expect(sent.map(({ name, value }) => [name, value])).toEqual([
      ['from', '2026-07-15'],
      ['to', '2026-07-18'],
    ]);
  });

  it('works with the keyboard, shows both ends and allows a single day', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<DateRangePicker label="Stay" defaultValue={range(30, 31)} onChange={onChange} />);
    await user.click(trigger());
    expect(day(30)).toHaveFocus();
    expect(day(30)).toHaveAccessibleName(/first day$/);
    expect(day(31)).toHaveAccessibleName(/last day$/);
    await user.keyboard('{Enter}{ArrowRight}{ArrowRight}');
    expect(screen.getByText('August 2026')).toBeInTheDocument();
    expect(selected()).toEqual(['2026-07-30', '2026-08-01']);
    await user.keyboard('{ArrowLeft}{ArrowLeft}{Enter}');
    expect(onChange).toHaveBeenLastCalledWith(range(30, 30));
  });

  it('forgets a first day without a last one', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<DateRangePicker label="Stay" defaultValue={range(1, 3)} onChange={onChange} />);
    await user.click(trigger());
    await user.click(day(20));
    await user.keyboard('{Escape}');
    expect(onChange).not.toHaveBeenCalled();
    await user.click(trigger());
    expect(selected()).toEqual(['2026-07-01', '2026-07-03']);
  });

  it('never crosses an unavailable day unless told to', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const props = {
      label: 'Stay',
      defaultValue: range(1, 3),
      isDateDisabled: (date: Date) => date.getDate() === 15,
      onChange,
    };
    const { unmount } = render(<DateRangePicker {...props} />);
    await user.click(trigger());
    await user.click(day(15));
    expect(screen.getByRole('status')).toHaveTextContent('Choose the first day.');
    await user.click(day(12));
    await user.click(day(18));
    expect(onChange).not.toHaveBeenCalled();
    expect(screen.getByRole('status')).toHaveTextContent('From Jul 18, 2026.');
    await user.click(day(16));
    expect(onChange).toHaveBeenLastCalledWith(range(16, 18));
    unmount();

    render(<DateRangePicker {...props} allowDisabledInRange />);
    await user.click(trigger());
    await user.click(day(12));
    await user.click(day(18));
    expect(onChange).toHaveBeenLastCalledWith(range(12, 18));
  });

  it('can be controlled and cleared, and takes its own format', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const props = { label: 'Stay', clearable: true, onChange };
    const { rerender } = render(
      <DateRangePicker
        {...props}
        value={range(1, 3)}
        format={({ start, end }) => `${start.getDate()} to ${end.getDate()}`}
      />,
    );
    expect(trigger()).toHaveTextContent('1 to 3');
    await user.click(screen.getByRole('button', { name: 'Clear dates' }));
    expect(onChange).toHaveBeenLastCalledWith(null);
    expect(trigger()).toHaveTextContent('1 to 3');
    rerender(<DateRangePicker {...props} value={null} />);
    expect(trigger()).toHaveTextContent('Pick dates');
  });

  it('treats a broken range as empty and forwards its ref', () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <DateRangePicker ref={ref} label="Stay" value={{ start: july(1), end: new Date('nope') }} />,
    );
    expect(ref.current).toHaveTextContent('Pick dates');
  });
});
