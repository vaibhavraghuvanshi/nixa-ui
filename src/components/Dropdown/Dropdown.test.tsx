import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from '../Button';
import { Dropdown } from './Dropdown';
import { MenuItem } from '../Menu';

describe('Dropdown', () => {
  it('opens menu on trigger click', async () => {
    const user = userEvent.setup();
    render(
      <Dropdown trigger={<Button>Open</Button>}>
        <MenuItem>Item one</MenuItem>
      </Dropdown>,
    );
    expect(screen.queryByRole('menuitem')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Open' }));
    expect(screen.getByRole('menuitem', { name: 'Item one' })).toBeInTheDocument();
  });

  it('closes on Escape', async () => {
    const user = userEvent.setup();
    render(
      <Dropdown trigger={<Button>Menu</Button>}>
        <MenuItem>Action</MenuItem>
      </Dropdown>,
    );
    await user.click(screen.getByRole('button', { name: 'Menu' }));
    expect(screen.getByRole('menuitem')).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('menuitem')).not.toBeInTheDocument();
  });

  it('calls onOpenChange', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(
      <Dropdown trigger={<Button>Toggle</Button>} onOpenChange={onOpenChange}>
        <MenuItem>Item</MenuItem>
      </Dropdown>,
    );
    await user.click(screen.getByRole('button', { name: 'Toggle' }));
    expect(onOpenChange).toHaveBeenCalledWith(true);
  });

  it('forwards ref to container', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Dropdown ref={ref} trigger={<Button>Ref</Button>}>
        <MenuItem>Item</MenuItem>
      </Dropdown>,
    );
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
