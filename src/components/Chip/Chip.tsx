import { forwardRef } from 'react';
import { CloseIcon } from '../../internal/icons';
import { cn } from '../../utils/cn';
import type { ChipProps } from './Chip.types';
import styles from './Chip.module.css';

export const Chip = forwardRef<HTMLSpanElement, ChipProps>(
  (
    {
      variant = 'secondary',
      selected = false,
      disabled = false,
      onSelect,
      onRemove,
      removeLabel = 'Remove',
      leftIcon,
      className,
      children,
      ...rest
    },
    ref,
  ) => {
    const content = (
      <>
        {leftIcon && (
          <span className={styles.icon} aria-hidden="true">
            {leftIcon}
          </span>
        )}
        {children}
      </>
    );

    return (
      <span
        ref={ref}
        className={cn(
          styles.chip,
          styles[variant],
          selected && styles.selected,
          disabled && styles.disabled,
          onSelect && styles.interactive,
          className,
        )}
        data-selected={selected || undefined}
        aria-disabled={disabled || undefined}
        {...rest}
      >
        {onSelect ? (
          <button
            type="button"
            className={styles.action}
            aria-pressed={selected}
            disabled={disabled}
            onClick={() => onSelect(!selected)}
          >
            {content}
          </button>
        ) : (
          content
        )}
        {onRemove && (
          <button
            type="button"
            className={styles.remove}
            onClick={onRemove}
            disabled={disabled}
            aria-label={removeLabel}
          >
            <CloseIcon size={12} strokeWidth={2.25} />
          </button>
        )}
      </span>
    );
  },
);

Chip.displayName = 'Chip';

export type { ChipProps, ChipVariant } from './Chip.types';
