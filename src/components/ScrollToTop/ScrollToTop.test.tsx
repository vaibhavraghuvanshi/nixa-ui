import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ScrollToTop } from './ScrollToTop';

describe('ScrollToTop', () => {
  beforeEach(() => {
    Object.defineProperty(window, 'scrollY', {
      configurable: true,
      value: 0,
      writable: true,
    });

    window.scrollTo = vi.fn();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('is hidden when scroll is below threshold', () => {
    render(<ScrollToTop threshold={300} />);
    expect(screen.queryByRole('button', { name: /scroll to top/i })).not.toBeInTheDocument();
  });

  it('becomes visible after scrolling past threshold', () => {
    render(<ScrollToTop threshold={300} />);

    Object.defineProperty(window, 'scrollY', { configurable: true, value: 400, writable: true });
    fireEvent.scroll(window);

    expect(screen.getByRole('button', { name: /scroll to top/i })).toHaveAttribute(
      'aria-hidden',
      'false',
    );
  });

  it('scrolls to top smoothly on click', async () => {
    const user = userEvent.setup();
    render(<ScrollToTop threshold={100} />);

    Object.defineProperty(window, 'scrollY', { configurable: true, value: 200, writable: true });
    fireEvent.scroll(window);

    await user.click(screen.getByRole('button', { name: /scroll to top/i }));
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
  });
});
