import { forwardRef } from 'react';
import { FieldControl, FieldFrame, fieldStyles, useFieldIds } from '../../internal/Field';
import { ChevronDownIcon } from '../../internal/icons';
import { cn } from '../../utils/cn';
import type { SelectProps } from './Select.types';
import styles from './Select.module.css';

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      hint,
      error,
      size = 'md',
      variant,
      fullWidth = false,
      startAdornment,
      className,
      id,
      disabled,
      required,
      options,
      children,
      placeholder,
      value,
      defaultValue,
      'aria-describedby': describedBy,
      ...rest
    },
    ref,
  ) => {
    const ids = useFieldIds({ id, hint, error, describedBy });
    // Without this the browser would skip the disabled placeholder and select the first option
    const initial = value === undefined && placeholder ? (defaultValue ?? '') : defaultValue;

    return (
      <FieldFrame
        ids={ids}
        label={label}
        hint={hint}
        error={error}
        required={required}
        fullWidth={fullWidth}
      >
        <FieldControl
          size={size}
          variant={variant}
          invalid={ids.invalid}
          disabled={disabled}
          startAdornment={startAdornment}
          className={styles.control}
        >
          <select
            ref={ref}
            id={ids.controlId}
            className={cn(fieldStyles.input, styles.select, className)}
            disabled={disabled}
            required={required}
            value={value}
            defaultValue={initial}
            aria-invalid={ids.invalid || undefined}
            aria-describedby={ids.describedBy}
            {...rest}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options?.map((option) => (
              <option key={option.value} value={option.value} disabled={option.disabled}>
                {option.label}
              </option>
            ))}
            {children}
          </select>
          <ChevronDownIcon className={styles.chevron} />
        </FieldControl>
      </FieldFrame>
    );
  },
);

Select.displayName = 'Select';

export type { SelectProps, SelectOption } from './Select.types';
