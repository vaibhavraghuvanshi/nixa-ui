import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NumberInput } from './NumberInput';

describe('NumberInput', () => {
  it('renders number input', () => {
    render(<NumberInput label="Qty" />);
    expect(screen.getByLabelText('Qty')).toHaveAttribute('type', 'number');
  });

  it('shows stepper buttons when enabled', () => {
    render(<NumberInput label="Qty" showStepper defaultValue={5} />);
    expect(screen.getByRole('button', { name: 'Increase value' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Decrease value' })).toBeInTheDocument();
  });

  it('increments value via stepper', async () => {
    const user = userEvent.setup();
    render(<NumberInput label="Qty" showStepper defaultValue={5} step={1} />);
    const input = screen.getByLabelText('Qty') as HTMLInputElement;
    await user.click(screen.getByRole('button', { name: 'Increase value' }));
    expect(Number(input.value)).toBe(6);
  });
});
