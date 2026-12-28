import { forwardRef, useId } from 'react';
import { useControllableState } from '../../hooks/useControllableState';
import { cn } from '../../utils/cn';
import type { SegmentedControlProps } from './SegmentedControl.types';
import styles from './SegmentedControl.module.css';

/** A few mutually exclusive choices, all visible. Built on native radio buttons. */
export const SegmentedControl = forwardRef<HTMLDivElement, SegmentedControlProps>(
  (
    {
      options,
      value,
      defaultValue,
      onChange,
      size = 'md',
      iconOnly = false,
      fullWidth = false,
      disabled = false,
      name,
      className,
      ...rest
    },
    ref,
  ) => {
    const [selected, setSelected] = useControllableState({
      value,
      defaultValue: defaultValue ?? options[0]?.value ?? '',
      onChange,
    });
    const generatedName = useId();

    return (
      <div
        ref={ref}
        role="radiogroup"
        className={cn(
          styles.root,
          styles[size],
          fullWidth && styles.fullWidth,
          disabled && styles.disabled,
          className,
        )}
        {...rest}
      >
        {options.map((option) => (
          <label key={option.value} className={styles.segment}>
            <input
              type="radio"
              className={styles.input}
              name={name ?? generatedName}
              value={option.value}
              checked={selected === option.value}
              disabled={disabled || option.disabled}
              onChange={() => setSelected(option.value)}
            />
            <span className={cn(styles.content, iconOnly && styles.iconOnly)}>
              {option.icon && (
                <span className={styles.icon} aria-hidden="true">
                  {option.icon}
                </span>
              )}
              <span className={cn(iconOnly && styles.srOnly)}>{option.label}</span>
            </span>
          </label>
        ))}
      </div>
    );
  },
);

SegmentedControl.displayName = 'SegmentedControl';

export type { SegmentedControlProps, SegmentedControlOption } from './SegmentedControl.types';
