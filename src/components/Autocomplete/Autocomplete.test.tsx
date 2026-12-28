import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Autocomplete } from './Autocomplete';

const options = ['Apple', 'Banana', 'Cherry'];

describe('Autocomplete', () => {
  it('renders combobox input', () => {
    render(<Autocomplete label="Fruit" options={options} />);
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });

  it('filters options on input', async () => {
    const user = userEvent.setup();
    render(<Autocomplete label="Fruit" options={options} />);
    await user.type(screen.getByRole('combobox'), 'ban');
    expect(screen.getByRole('option', { name: 'Banana' })).toBeInTheDocument();
    expect(screen.queryByRole('option', { name: 'Apple' })).not.toBeInTheDocument();
  });

  it('calls onSelect when option chosen', async () => {
    const onSelect = vi.fn();
    const user = userEvent.setup();
    render(<Autocomplete label="Fruit" options={options} onSelect={onSelect} />);
    await user.type(screen.getByRole('combobox'), 'app');
    await user.click(screen.getByRole('option', { name: 'Apple' }));
    expect(onSelect).toHaveBeenCalledWith('Apple');
  });
});
