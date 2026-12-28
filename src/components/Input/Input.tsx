import { forwardRef } from 'react';
import { FieldControl, FieldFrame, fieldStyles, useFieldIds } from '../../internal/Field';
import { cn } from '../../utils/cn';
import type { InputProps } from './Input.types';

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      hint,
      error,
      size = 'md',
      variant = 'outline',
      radius,
      startAdornment,
      endAdornment,
      fullWidth = false,
      className,
      wrapperClassName,
      fieldClassName,
      fieldStyle,
      id,
      disabled,
      required,
      'aria-describedby': describedBy,
      ...rest
    },
    ref,
  ) => {
    const ids = useFieldIds({ id, hint, error, describedBy });

    return (
      <FieldFrame
        ids={ids}
        label={label}
        hint={hint}
        error={error}
        required={required}
        fullWidth={fullWidth}
        className={wrapperClassName}
      >
        <FieldControl
          size={size}
          variant={variant}
          radius={radius}
          invalid={ids.invalid}
          disabled={disabled}
          startAdornment={startAdornment}
          endAdornment={endAdornment}
          className={fieldClassName}
          style={fieldStyle}
        >
          <input
            ref={ref}
            id={ids.controlId}
            className={cn(fieldStyles.input, className)}
            disabled={disabled}
            required={required}
            aria-invalid={ids.invalid || undefined}
            aria-describedby={ids.describedBy}
            {...rest}
          />
        </FieldControl>
      </FieldFrame>
    );
  },
);

Input.displayName = 'Input';

export type { InputProps, InputSize, InputVariant, InputRadius } from './Input.types';
