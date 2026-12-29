import { forwardRef, useId, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '../utils/cn';
import { joinIds } from '../utils/compose';
import styles from './Field.module.css';

export type FieldSize = 'sm' | 'md' | 'lg';
export type FieldVariant = 'outline' | 'filled' | 'ghost' | 'underline';
export type FieldRadius = 'none' | 'sm' | 'md' | 'lg' | 'full';

const radiusClass: Record<FieldRadius, string> = {
  none: styles.radiusNone,
  sm: styles.radiusSm,
  md: styles.radiusMd,
  lg: styles.radiusLg,
  full: styles.radiusFull,
};

/** Props every form field in the library accepts. */
export interface FieldProps {
  /** Visible label rendered above the control. */
  label?: ReactNode;
  /** Helper text shown below the control. */
  hint?: ReactNode;
  /** Error message; when set, marks the field as invalid and replaces the hint. */
  error?: ReactNode;
  /** Visual size. */
  size?: FieldSize;
  /** Stretch to fill the container width. */
  fullWidth?: boolean;
}

/** Resolves the ids and ARIA wiring between a control, its label and its messages. */
export function useFieldIds({
  id,
  hint,
  error,
  describedBy,
}: {
  id?: string;
  hint?: ReactNode;
  error?: ReactNode;
  describedBy?: string;
}) {
  const generated = useId();
  const controlId = id ?? generated;
  const invalid = Boolean(error);
  return {
    controlId,
    labelId: `${controlId}-label`,
    hintId: `${controlId}-hint`,
    errorId: `${controlId}-error`,
    invalid,
    describedBy: joinIds(
      describedBy,
      Boolean(hint) && !invalid && `${controlId}-hint`,
      invalid && `${controlId}-error`,
    ),
  };
}

export type FieldIds = ReturnType<typeof useFieldIds>;

export interface FieldFrameProps extends Pick<
  FieldProps,
  'label' | 'hint' | 'error' | 'fullWidth'
> {
  ids: FieldIds;
  /** Marks the field as required. */
  required?: boolean;
  /** Extra classes for the outermost element. */
  className?: string;
  /** `span` for controls a <label> can't target, such as groups. */
  labelAs?: 'label' | 'span';
  children: ReactNode;
}

/** Label above, messages below. */
export function FieldFrame({
  ids,
  label,
  hint,
  error,
  required,
  fullWidth,
  className,
  labelAs = 'label',
  children,
}: FieldFrameProps) {
  const labelContent = (
    <>
      {label}
      {required && (
        <span className={styles.required} aria-hidden="true">
          *
        </span>
      )}
    </>
  );
  return (
    <div className={cn(styles.wrapper, fullWidth && styles.fullWidth, className)}>
      {label &&
        (labelAs === 'label' ? (
          <label id={ids.labelId} className={styles.label} htmlFor={ids.controlId}>
            {labelContent}
          </label>
        ) : (
          <span id={ids.labelId} className={styles.label}>
            {labelContent}
          </span>
        ))}
      {children}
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
}

export interface FieldControlOptions {
  /** Overall size. */
  size?: FieldSize;
  variant?: FieldVariant;
  radius?: FieldRadius;
  invalid?: boolean;
  /** Prevents interaction and dims the control. */
  disabled?: boolean;
}

/** Classes for the bordered shell, for controls that are their own shell (a button). */
export function fieldControlClass({
  size = 'md',
  variant = 'outline',
  radius,
  invalid,
  disabled,
}: FieldControlOptions) {
  return cn(
    styles.field,
    styles[variant],
    styles[size],
    radius && radiusClass[radius],
    invalid && styles.invalid,
    disabled && styles.disabled,
  );
}

export interface FieldControlProps
  extends FieldControlOptions, Omit<HTMLAttributes<HTMLDivElement>, 'style'> {
  startAdornment?: ReactNode;
  endAdornment?: ReactNode;
  /** Inline styles for the outermost element. */
  style?: CSSProperties;
}

/** The bordered shell around a native control, with room for adornments. */
export const FieldControl = forwardRef<HTMLDivElement, FieldControlProps>(
  (
    {
      size = 'md',
      variant = 'outline',
      radius,
      invalid,
      disabled,
      startAdornment,
      endAdornment,
      className,
      children,
      ...rest
    },
    ref,
  ) => (
    <div
      ref={ref}
      className={cn(fieldControlClass({ size, variant, radius, invalid, disabled }), className)}
      data-variant={variant}
      data-size={size}
      data-invalid={invalid || undefined}
      {...rest}
    >
      {startAdornment && (
        <span className={cn(styles.adornment, styles.adornmentStart)}>{startAdornment}</span>
      )}
      {children}
      {endAdornment && (
        <span className={cn(styles.adornment, styles.adornmentEnd)}>{endAdornment}</span>
      )}
    </div>
  ),
);

FieldControl.displayName = 'FieldControl';

/** Shared control classes. Typed plainly, because the type build can't read CSS modules. */
export const fieldStyles: Record<string, string> = styles;
