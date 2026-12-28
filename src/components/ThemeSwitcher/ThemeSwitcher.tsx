import { forwardRef } from 'react';
import { useTheme, type ThemePreference } from '../../hooks/useTheme';
import { MonitorIcon, MoonIcon, SunIcon } from '../../internal/icons';
import { cn } from '../../utils/cn';
import { SegmentedControl } from '../SegmentedControl';
import type { ThemeSwitcherProps } from './ThemeSwitcher.types';
import styles from './ThemeSwitcher.module.css';

export const ThemeSwitcher = forwardRef<HTMLButtonElement, ThemeSwitcherProps>(
  (
    {
      theme: themeProp,
      defaultTheme,
      onThemeChange,
      persist = false,
      storageKey,
      variant = 'button',
      className,
      'aria-label': ariaLabel,
    },
    ref,
  ) => {
    const { theme, preference, setTheme, toggleTheme } = useTheme({
      theme: themeProp,
      defaultTheme,
      onThemeChange,
      persist,
      storageKey,
    });

    const isDark = theme === 'dark';
    const label = ariaLabel ?? (isDark ? 'Switch to light theme' : 'Switch to dark theme');

    if (variant === 'segmented') {
      return (
        <SegmentedControl
          size="sm"
          iconOnly
          className={className}
          aria-label={ariaLabel ?? 'Theme'}
          value={preference}
          onChange={(next) => setTheme(next as ThemePreference)}
          options={[
            { value: 'light', label: 'Light', icon: <SunIcon /> },
            { value: 'dark', label: 'Dark', icon: <MoonIcon /> },
            { value: 'system', label: 'System', icon: <MonitorIcon /> },
          ]}
        />
      );
    }

    if (variant === 'switch') {
      return (
        <button
          ref={ref}
          type="button"
          role="switch"
          aria-checked={isDark}
          aria-label={ariaLabel ?? 'Dark theme'}
          className={cn(styles.switch, isDark && styles.switchChecked, className)}
          onClick={toggleTheme}
        >
          <span className={styles.thumb}>
            {isDark ? <MoonIcon size={12} /> : <SunIcon size={12} />}
          </span>
        </button>
      );
    }

    return (
      <button
        ref={ref}
        type="button"
        className={cn(styles.button, className)}
        onClick={toggleTheme}
        aria-label={label}
      >
        <span key={theme} className={styles.icon}>
          {isDark ? <MoonIcon size={18} /> : <SunIcon size={18} />}
        </span>
      </button>
    );
  },
);

ThemeSwitcher.displayName = 'ThemeSwitcher';

export type { ThemeSwitcherProps, ThemeSwitcherVariant } from './ThemeSwitcher.types';
