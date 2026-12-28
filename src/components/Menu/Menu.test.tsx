import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Menu, MenuItem, MenuSeparator } from './Menu';

describe('Menu', () => {
  it('renders menu items with menu role', () => {
    render(
      <Menu>
        <MenuItem>Profile</MenuItem>
        <MenuSeparator />
        <MenuItem href="/logout">Logout</MenuItem>
      </Menu>,
    );
    expect(screen.getByRole('menu')).toBeInTheDocument();
    expect(screen.getAllByRole('menuitem')).toHaveLength(2);
    expect(screen.getByRole('separator')).toBeInTheDocument();
  });

  it('calls onClick on menu item click', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Menu>
        <MenuItem onClick={onClick}>Action</MenuItem>
      </Menu>,
    );
    await user.click(screen.getByRole('menuitem', { name: 'Action' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('forwards ref on Menu', () => {
    const ref = createRef<HTMLUListElement>();
    render(
      <Menu ref={ref}>
        <MenuItem>Item</MenuItem>
      </Menu>,
    );
    expect(ref.current?.tagName).toBe('UL');
  });
});
