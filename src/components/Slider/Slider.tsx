import { forwardRef, type CSSProperties, type InputHTMLAttributes, type ReactNode } from 'react';
import { useControllableState } from '../../hooks/useControllableState';
import { FieldFrame, useFieldIds, type FieldProps } from '../../internal/Field';
import { cn } from '../../utils/cn';
import { composeHandlers } from '../../utils/compose';
import styles from './Slider.module.css';

export interface SliderProps
  extends
    Omit<
      InputHTMLAttributes<HTMLInputElement>,
      'type' | 'size' | 'value' | 'defaultValue' | 'onChange' | 'min' | 'max' | 'step'
    >,
    Omit<FieldProps, 'size'> {
  /** Controlled value. */
  value?: number;
  /** Starting value when uncontrolled. */
  defaultValue?: number;
  /** Called with the new value. */
  onChange?: (value: number) => void;
  /** Called once, when the thumb is released or a key is let go. */
  onChangeEnd?: (value: number) => void;
  /** Smallest value. */
  min?: number;
  /** Largest value. */
  max?: number;
  /** Distance between values. */
  step?: number;
  /** Overall size. */
  size?: 'sm' | 'md';
  /** Print the value beside the label. */
  showValue?: boolean;
  /** How the value reads, on screen and to assistive tech: `(v) => `${v}%``. */
  formatValue?: (value: number) => string;
  /** Labels under the track. */
  marks?: Array<{ value: number; label: ReactNode }>;
}

/** Pick a number by feel. For exact numbers, use `NumberInput`. */
export const Slider = forwardRef<HTMLInputElement, SliderProps>(
  (
    {
      label,
      hint,
      error,
      fullWidth = true,
      size = 'md',
      value: valueProp,
      defaultValue,
      onChange,
      onChangeEnd,
      min = 0,
      max = 100,
      step = 1,
      showValue = false,
      formatValue = String,
      marks,
      id,
      className,
      style,
      onPointerUp,
      onKeyUp,
      'aria-describedby': describedBy,
      ...rest
    },
    ref,
  ) => {
    const [value, setValue] = useControllableState({
      value: valueProp,
      defaultValue: defaultValue ?? min,
      onChange,
    });
    const ids = useFieldIds({ id, hint, error, describedBy });
    const share = (point: number) => (max > min ? (point - min) / (max - min) : 0);
    const end = () => onChangeEnd?.(value);

    return (
      <FieldFrame ids={ids} hint={hint} error={error} fullWidth={fullWidth}>
        {(label || showValue) && (
          <div className={styles.header}>
            {label && (
              <label className={styles.label} htmlFor={ids.controlId}>
                {label}
              </label>
            )}
            {showValue && (
              <output className={styles.value} htmlFor={ids.controlId}>
                {formatValue(value)}
              </output>
            )}
          </div>
        )}
        <input
          ref={ref}
          id={ids.controlId}
          type="range"
          className={cn(styles.slider, styles[size], className)}
          style={{ '--fill': share(value), ...style } as CSSProperties}
          aria-describedby={ids.describedBy}
          aria-invalid={ids.invalid || undefined}
          aria-valuetext={formatValue(value)}
          onPointerUp={composeHandlers(onPointerUp, end)}
          onKeyUp={composeHandlers(onKeyUp, end)}
          {...rest}
          {...{ min, max, step, value }}
          onChange={(event) => setValue(event.target.valueAsNumber)}
        />
        {marks && (
          <div className={styles.marks} aria-hidden="true">
            {marks.map((mark) => (
              <span
                key={mark.value}
                className={styles.mark}
                style={{ '--at': share(mark.value) } as CSSProperties}
              >
                {mark.label}
              </span>
            ))}
          </div>
        )}
      </FieldFrame>
    );
  },
);

Slider.displayName = 'Slider';
