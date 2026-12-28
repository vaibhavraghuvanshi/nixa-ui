import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Drawer } from './Drawer';

describe('Drawer', () => {
  it('does not render when closed', () => {
    render(
      <Drawer open={false} onClose={() => undefined} title="Hidden">
        Content
      </Drawer>,
    );
    expect(screen.queryByText('Content')).not.toBeInTheDocument();
  });

  it('renders title and children when open', () => {
    render(
      <Drawer open onClose={() => undefined} title="Settings">
        Drawer body
      </Drawer>,
    );
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Settings')).toBeInTheDocument();
    expect(screen.getByText('Drawer body')).toBeInTheDocument();
  });

  it('forwards ref to the panel element', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Drawer ref={ref} open onClose={() => undefined} title="Ref drawer">
        Body
      </Drawer>,
    );
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });

  it('calls onClose when close button is clicked', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(
      <Drawer open onClose={onClose} title="Closeable">
        Body
      </Drawer>,
    );
    await user.click(screen.getByRole('button', { name: 'Close drawer' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when Escape is pressed', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(
      <Drawer open onClose={onClose} title="Escapable">
        Body
      </Drawer>,
    );
    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
