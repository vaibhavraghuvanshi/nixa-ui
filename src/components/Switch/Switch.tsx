import { forwardRef, useId } from 'react';
import { useControllableState } from '../../hooks/useControllableState';
import { cn } from '../../utils/cn';
import { composeHandlers, joinIds } from '../../utils/compose';
import type { SwitchProps } from './Switch.types';
import styles from './Switch.module.css';

export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(
  (
    {
      checked,
      defaultChecked = false,
      onCheckedChange,
      label,
      description,
      disabled = false,
      size = 'md',
      id,
      className,
      name,
      value = 'on',
      onClick,
      'aria-describedby': describedBy,
      ...rest
    },
    ref,
  ) => {
    const [isChecked, setChecked] = useControllableState({
      value: checked,
      defaultValue: defaultChecked,
      onChange: onCheckedChange,
    });
    const generatedId = useId();
    const switchId = id ?? generatedId;

    return (
      <label className={cn(styles.wrapper, disabled && styles.wrapperDisabled, className)}>
        <button
          ref={ref}
          id={switchId}
          type="button"
          role="switch"
          aria-checked={isChecked}
          aria-labelledby={label ? `${switchId}-label` : undefined}
          aria-describedby={joinIds(describedBy, Boolean(description) && `${switchId}-description`)}
          className={cn(styles.switch, styles[size], isChecked && styles.switchChecked)}
          onClick={composeHandlers(onClick, () => setChecked(!isChecked))}
          disabled={disabled}
          {...rest}
        >
          <span className={styles.thumb} />
        </button>
        {name && isChecked && !disabled && <input type="hidden" name={name} value={value} />}
        {(label || description) && (
          <span className={styles.text}>
            {label && (
              <span id={`${switchId}-label`} className={styles.label}>
                {label}
              </span>
            )}
            {description && (
              <span id={`${switchId}-description`} className={styles.description}>
                {description}
              </span>
            )}
          </span>
        )}
      </label>
    );
  },
);

Switch.displayName = 'Switch';

export type { SwitchProps, SwitchSize } from './Switch.types';
