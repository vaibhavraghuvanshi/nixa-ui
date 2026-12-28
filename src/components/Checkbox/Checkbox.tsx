import { forwardRef, useEffect, useRef } from 'react';
import { useFieldIds } from '../../internal/Field';
import { cn } from '../../utils/cn';
import { useMergedRefs } from '../../utils/compose';
import type { CheckboxProps } from './Checkbox.types';
import styles from './Checkbox.module.css';

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      label,
      hint,
      error,
      className,
      id,
      disabled,
      indeterminate = false,
      'aria-describedby': describedBy,
      ...rest
    },
    ref,
  ) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const mergedRef = useMergedRefs(ref, inputRef);
    const ids = useFieldIds({ id, hint, error, describedBy });

    // Runs after every render: clicking clears the native flag, so a controlled
    // parent that keeps `indeterminate` needs it put back
    useEffect(() => {
      if (inputRef.current) inputRef.current.indeterminate = indeterminate;
    });

    return (
      <div className={styles.wrapper}>
        <label className={cn(styles.field, disabled && styles.fieldDisabled)}>
          <input
            ref={mergedRef}
            id={ids.controlId}
            type="checkbox"
            className={cn(styles.checkbox, className)}
            disabled={disabled}
            aria-invalid={ids.invalid || undefined}
            aria-describedby={ids.describedBy}
            {...rest}
          />
          {label && <span className={styles.label}>{label}</span>}
        </label>
        {hint && !error && (
          <p id={ids.hintId} className={styles.hint}>
            {hint}
          </p>
        )}
        {error && (
          <p id={ids.errorId} className={styles.errorText} role="alert">
            {error}
          </p>
        )}
      </div>
    );
  },
);

Checkbox.displayName = 'Checkbox';

export type { CheckboxProps } from './Checkbox.types';
