import { createContext, forwardRef, useContext, useId } from 'react';
import { useControllableState } from '../../hooks/useControllableState';
import { FieldFrame, useFieldIds } from '../../internal/Field';
import { cn } from '../../utils/cn';
import type { RadioGroupContextValue, RadioGroupProps, RadioProps } from './Radio.types';
import styles from './Radio.module.css';

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

export const RadioGroup = forwardRef<HTMLDivElement, RadioGroupProps>(
  (
    {
      name,
      value,
      defaultValue,
      onChange,
      orientation = 'vertical',
      children,
      className,
      label,
      hint,
      error,
      disabled,
      required,
      id,
      'aria-describedby': describedBy,
      ...rest
    },
    ref,
  ) => {
    const generatedName = useId();
    const [current, setCurrent] = useControllableState({
      value,
      defaultValue: defaultValue ?? '',
      onChange,
    });
    const ids = useFieldIds({ id, hint, error, describedBy });

    return (
      <RadioGroupContext.Provider
        value={{
          name: name ?? generatedName,
          value: current,
          onChange: setCurrent,
          disabled,
          required,
        }}
      >
        <div
          ref={ref}
          id={ids.controlId}
          role="radiogroup"
          aria-labelledby={label ? ids.labelId : undefined}
          aria-describedby={ids.describedBy}
          aria-invalid={ids.invalid || undefined}
          aria-required={required || undefined}
          className={cn(styles.group, className)}
          {...rest}
        >
          <FieldFrame
            ids={ids}
            label={label}
            labelAs="span"
            hint={hint}
            error={error}
            required={required}
          >
            <div
              className={cn(
                styles.options,
                orientation === 'horizontal' ? styles.optionsHorizontal : styles.optionsVertical,
              )}
            >
              {children}
            </div>
          </FieldFrame>
        </div>
      </RadioGroupContext.Provider>
    );
  },
);

RadioGroup.displayName = 'RadioGroup';

export const Radio = forwardRef<HTMLInputElement, RadioProps>(
  ({ value, label, description, disabled = false, className, id, ...rest }, ref) => {
    const group = useContext(RadioGroupContext);
    const generatedId = useId();
    const inputId = id ?? generatedId;

    if (!group) {
      throw new Error('Radio must be used within a RadioGroup');
    }

    const isDisabled = disabled || group.disabled;

    return (
      <label className={cn(styles.field, isDisabled && styles.fieldDisabled)}>
        <input
          ref={ref}
          id={inputId}
          aria-labelledby={label ? `${inputId}-label` : undefined}
          aria-describedby={description ? `${inputId}-description` : undefined}
          {...rest}
          type="radio"
          name={group.name}
          value={value}
          checked={group.value === value}
          disabled={isDisabled}
          required={group.required}
          onChange={() => group.onChange?.(value)}
          className={cn(styles.radio, className)}
        />
        {(label || description) && (
          <span className={styles.text}>
            {label && (
              <span id={`${inputId}-label`} className={styles.label}>
                {label}
              </span>
            )}
            {description && (
              <span id={`${inputId}-description`} className={styles.description}>
                {description}
              </span>
            )}
          </span>
        )}
      </label>
    );
  },
);

Radio.displayName = 'Radio';

export type { RadioGroupProps, RadioProps, RadioGroupOrientation } from './Radio.types';
