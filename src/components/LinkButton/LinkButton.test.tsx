import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LinkButton } from './LinkButton';

describe('LinkButton', () => {
  it('renders as a link with children', () => {
    render(<LinkButton href="/docs">View docs</LinkButton>);
    const link = screen.getByRole('link', { name: 'View docs' });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/docs');
  });

  it('forwards ref to the underlying anchor element', () => {
    const ref = createRef<HTMLAnchorElement>();
    render(
      <LinkButton ref={ref} href="/home">
        Home
      </LinkButton>,
    );
    expect(ref.current).toBeInstanceOf(HTMLAnchorElement);
  });

  it('opens external links in a new tab', () => {
    render(
      <LinkButton href="https://example.com" external>
        External
      </LinkButton>,
    );
    const link = screen.getByRole('link', { name: 'External' });
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('cannot be followed when disabled', () => {
    render(
      <LinkButton href="/blocked" disabled>
        Blocked
      </LinkButton>,
    );
    const link = screen.getByRole('link', { name: 'Blocked' });
    expect(link).toHaveAttribute('aria-disabled', 'true');
    expect(link).not.toHaveAttribute('href');
  });

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn((event) => event.preventDefault());
    render(
      <LinkButton href="#" onClick={onClick}>
        Click
      </LinkButton>,
    );
    await user.click(screen.getByRole('link', { name: 'Click' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
