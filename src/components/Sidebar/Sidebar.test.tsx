import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Sidebar } from './Sidebar';

describe('Sidebar', () => {
  it('renders header, nav items, and footer', () => {
    render(
      <Sidebar header="Menu" footer="Footer">
        <a href="/home">Home</a>
      </Sidebar>,
    );
    expect(screen.getByText('Menu')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
    expect(screen.getByText('Footer')).toBeInTheDocument();
  });

  it('forwards ref to the aside element', () => {
    const ref = createRef<HTMLElement>();
    render(<Sidebar ref={ref}>Nav</Sidebar>);
    expect(ref.current?.tagName).toBe('ASIDE');
  });

  it('calls onOpenChange when collapse toggle is clicked', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(
      <Sidebar open collapsible onOpenChange={onOpenChange} header="Nav">
        Items
      </Sidebar>,
    );
    await user.click(screen.getByRole('button', { name: 'Collapse sidebar' }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});
