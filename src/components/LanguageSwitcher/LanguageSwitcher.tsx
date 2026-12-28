import { forwardRef } from 'react';
import { useControllableState } from '../../hooks/useControllableState';
import { GlobeIcon } from '../../internal/icons';
import { cn } from '../../utils/cn';
import { Select } from '../Select';
import type { LanguageSwitcherProps } from './LanguageSwitcher.types';
import styles from './LanguageSwitcher.module.css';

export const LanguageSwitcher = forwardRef<HTMLDivElement, LanguageSwitcherProps>(
  (
    {
      languages,
      value,
      defaultValue,
      onChange,
      variant = 'dropdown',
      size = 'md',
      className,
      'aria-label': ariaLabel = 'Select language',
    },
    ref,
  ) => {
    const [selectedValue, setSelectedValue] = useControllableState({
      value,
      defaultValue: defaultValue ?? languages[0]?.code ?? '',
      onChange,
    });

    if (variant === 'buttons') {
      return (
        <div
          ref={ref}
          role="group"
          aria-label={ariaLabel}
          className={cn(styles.root, styles.buttonGroup, className)}
        >
          {languages.map((language) => {
            const isActive = language.code === selectedValue;

            return (
              <button
                key={language.code}
                type="button"
                lang={language.code}
                className={cn(styles.button, isActive && styles.buttonActive)}
                aria-pressed={isActive}
                onClick={() => setSelectedValue(language.code)}
              >
                {language.label}
              </button>
            );
          })}
        </div>
      );
    }

    return (
      <div ref={ref} className={cn(styles.root, className)}>
        <Select
          size={size}
          aria-label={ariaLabel}
          startAdornment={<GlobeIcon />}
          value={selectedValue}
          onChange={(event) => setSelectedValue(event.target.value)}
          options={languages.map(({ code, label }) => ({ value: code, label }))}
        />
      </div>
    );
  },
);

LanguageSwitcher.displayName = 'LanguageSwitcher';

export type {
  LanguageSwitcherProps,
  LanguageSwitcherVariant,
  LanguageOption,
} from './LanguageSwitcher.types';
