import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Checkbox } from './Checkbox';

describe('Checkbox', () => {
  it('renders checkbox with label', () => {
    render(<Checkbox label="Accept terms" />);
    expect(screen.getByLabelText('Accept terms')).toBeInTheDocument();
  });

  it('toggles checked state', async () => {
    const user = userEvent.setup();
    render(<Checkbox label="Option" />);
    const checkbox = screen.getByLabelText('Option');
    await user.click(checkbox);
    expect(checkbox).toBeChecked();
  });

  it('shows error message', () => {
    render(<Checkbox label="Option" error="Required" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Required');
  });
});
