import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeSwitcher } from './ThemeSwitcher';
import { DEFAULT_THEME_STORAGE_KEY } from '../../hooks/useTheme';

describe('ThemeSwitcher', () => {
  beforeEach(() => {
    document.documentElement.removeAttribute('data-theme');
    localStorage.clear();
  });

  afterEach(() => {
    document.documentElement.removeAttribute('data-theme');
    localStorage.clear();
  });

  it('renders a theme toggle button', () => {
    render(<ThemeSwitcher />);
    expect(screen.getByRole('button', { name: /switch to dark theme/i })).toBeInTheDocument();
  });

  it('toggles data-theme on documentElement', async () => {
    const user = userEvent.setup();
    render(<ThemeSwitcher />);

    await user.click(screen.getByRole('button', { name: /switch to dark theme/i }));
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');

    await user.click(screen.getByRole('button', { name: /switch to light theme/i }));
    expect(document.documentElement.hasAttribute('data-theme')).toBe(false);
  });

  it('calls onThemeChange in controlled mode', async () => {
    const onThemeChange = vi.fn();
    const user = userEvent.setup();

    render(<ThemeSwitcher theme="light" onThemeChange={onThemeChange} />);
    await user.click(screen.getByRole('button', { name: /switch to dark theme/i }));

    expect(onThemeChange).toHaveBeenCalledWith('dark');
  });

  it('persists theme to localStorage when enabled', async () => {
    const user = userEvent.setup();
    render(<ThemeSwitcher persist storageKey={DEFAULT_THEME_STORAGE_KEY} />);

    await user.click(screen.getByRole('button', { name: /switch to dark theme/i }));
    expect(localStorage.getItem(DEFAULT_THEME_STORAGE_KEY)).toBe('dark');
  });

  it('renders switch variant with switch role', () => {
    render(<ThemeSwitcher variant="switch" />);
    expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'false');
  });
});
