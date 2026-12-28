import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MultiSelect } from './MultiSelect';

const options = [
  { value: 'a', label: 'Alpha' },
  { value: 'b', label: 'Beta' },
];

describe('MultiSelect', () => {
  it('renders trigger button', () => {
    render(<MultiSelect label="Tags" options={options} />);
    expect(screen.getByRole('button')).toHaveTextContent('Select options');
  });

  it('opens dropdown and selects option', async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();
    render(<MultiSelect label="Tags" options={options} onChange={onChange} />);
    await user.click(screen.getByRole('button'));
    await user.click(screen.getByText('Alpha'));
    expect(onChange).toHaveBeenCalledWith(['a']);
  });

  it('closes on Escape', async () => {
    const user = userEvent.setup();
    render(<MultiSelect label="Tags" options={options} />);
    await user.click(screen.getByRole('button'));
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });
});
