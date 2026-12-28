import { createRef, useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ToggleButton } from './ToggleButton';

describe('ToggleButton', () => {
  it('renders children', () => {
    render(<ToggleButton>Toggle</ToggleButton>);
    expect(screen.getByRole('button', { name: 'Toggle' })).toBeInTheDocument();
  });

  it('forwards ref to the underlying button element', () => {
    const ref = createRef<HTMLButtonElement>();
    render(<ToggleButton ref={ref}>Ref toggle</ToggleButton>);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });

  it('toggles pressed state in uncontrolled mode', async () => {
    const user = userEvent.setup();
    const onPressedChange = vi.fn();
    render(
      <ToggleButton defaultPressed={false} onPressedChange={onPressedChange}>
        Toggle
      </ToggleButton>,
    );
    const button = screen.getByRole('button', { name: 'Toggle' });
    expect(button).toHaveAttribute('aria-pressed', 'false');

    await user.click(button);
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(onPressedChange).toHaveBeenCalledWith(true);

    await user.click(button);
    expect(button).toHaveAttribute('aria-pressed', 'false');
    expect(onPressedChange).toHaveBeenCalledWith(false);
  });

  it('respects controlled pressed state', async () => {
    const user = userEvent.setup();
    const onPressedChange = vi.fn();

    function ControlledToggle() {
      const [pressed, setPressed] = useState(false);
      return (
        <ToggleButton
          pressed={pressed}
          onPressedChange={(next) => {
            setPressed(next);
            onPressedChange(next);
          }}
        >
          Controlled
        </ToggleButton>
      );
    }

    render(<ControlledToggle />);
    const button = screen.getByRole('button', { name: 'Controlled' });
    expect(button).toHaveAttribute('aria-pressed', 'false');

    await user.click(button);
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(onPressedChange).toHaveBeenCalledWith(true);
  });

  it('is disabled when disabled prop is set', () => {
    render(<ToggleButton disabled>Disabled</ToggleButton>);
    expect(screen.getByRole('button', { name: 'Disabled' })).toBeDisabled();
  });
});
