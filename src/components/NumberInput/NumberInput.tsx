import { forwardRef, useRef } from 'react';
import { FieldControl, FieldFrame, fieldStyles, useFieldIds } from '../../internal/Field';
import { ChevronDownIcon, ChevronUpIcon } from '../../internal/icons';
import { cn } from '../../utils/cn';
import { useMergedRefs } from '../../utils/compose';
import { setNativeValue } from '../../utils/setNativeValue';
import type { NumberInputProps } from './NumberInput.types';
import styles from './NumberInput.module.css';

/** Decimal places, including numbers JavaScript prints as `1e-7`. */
const decimals = (value: number) => {
  const [digits, exponent = '0'] = String(value).split('e-');
  return Math.min((digits.split('.')[1]?.length ?? 0) + Number(exponent), 100);
};

export const NumberInput = forwardRef<HTMLInputElement, NumberInputProps>(
  (
    {
      label,
      hint,
      error,
      size = 'md',
      variant,
      radius,
      startAdornment,
      endAdornment,
      fullWidth = false,
      className,
      id,
      disabled,
      readOnly,
      required,
      min,
      max,
      step = 1,
      showStepper = false,
      'aria-describedby': describedBy,
      ...rest
    },
    ref,
  ) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const mergedRef = useMergedRefs(ref, inputRef);
    const ids = useFieldIds({ id, hint, error, describedBy });

    const adjust = (direction: 1 | -1) => {
      const input = inputRef.current;
      if (!input || disabled || readOnly) return;
      const current = parseFloat(input.value) || 0;
      // Round to the finer of the two precisions so 0.1 + 0.2 reads 0.3
      const precision = Math.max(decimals(current), decimals(step));
      let next = Number((current + direction * step).toFixed(precision));
      if (min !== undefined) next = Math.max(min, next);
      if (max !== undefined) next = Math.min(max, next);
      if (String(next) !== input.value) setNativeValue(input, String(next));
    };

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
          radius={radius}
          invalid={ids.invalid}
          disabled={disabled}
          startAdornment={startAdornment}
          endAdornment={endAdornment}
          className={cn(showStepper && styles.withStepper)}
        >
          <input
            ref={mergedRef}
            id={ids.controlId}
            type="number"
            inputMode={decimals(step) > 0 ? 'decimal' : 'numeric'}
            min={min}
            max={max}
            step={step}
            className={cn(fieldStyles.input, styles.input, className)}
            disabled={disabled}
            readOnly={readOnly}
            required={required}
            aria-invalid={ids.invalid || undefined}
            aria-describedby={ids.describedBy}
            {...rest}
          />
          {showStepper && (
            // Out of the tab order: the field itself steps with the arrow keys
            <span className={styles.stepper}>
              <button
                type="button"
                className={styles.stepperButton}
                onClick={() => adjust(1)}
                disabled={disabled || readOnly}
                aria-label="Increase value"
                tabIndex={-1}
              >
                <ChevronUpIcon size={12} />
              </button>
              <button
                type="button"
                className={styles.stepperButton}
                onClick={() => adjust(-1)}
                disabled={disabled || readOnly}
                aria-label="Decrease value"
                tabIndex={-1}
              >
                <ChevronDownIcon size={12} />
              </button>
            </span>
          )}
        </FieldControl>
      </FieldFrame>
    );
  },
);

NumberInput.displayName = 'NumberInput';

export type { NumberInputProps } from './NumberInput.types';
