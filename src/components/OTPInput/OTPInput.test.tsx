import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { OTPInput } from './OTPInput';

describe('OTPInput', () => {
  it('renders correct number of inputs', () => {
    render(<OTPInput length={4} />);
    expect(screen.getAllByRole('textbox')).toHaveLength(4);
  });

  it('accepts digit input and focuses next', async () => {
    const user = userEvent.setup();
    render(<OTPInput length={4} />);
    const inputs = screen.getAllByRole('textbox');
    await user.type(inputs[0], '1');
    expect(inputs[0]).toHaveValue('1');
    expect(inputs[1]).toHaveFocus();
  });

  it('calls onChange with combined value', async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();
    render(<OTPInput length={4} onChange={onChange} />);
    const inputs = screen.getAllByRole('textbox');
    await user.type(inputs[0], '1');
    expect(onChange).toHaveBeenCalledWith('1');
  });

  it('supports paste', async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();
    render(<OTPInput length={6} onChange={onChange} />);
    const inputs = screen.getAllByRole('textbox');
    await user.click(inputs[0]);
    await user.paste('123456');
    expect(onChange).toHaveBeenCalledWith('123456');
  });
});
