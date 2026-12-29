import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react';
import { FieldFrame, useFieldIds } from '../../internal/Field';

/** What a control needs to be wired to its label and messages. */
export interface FormFieldControlProps {
  id: string;
  required?: boolean;
  'aria-describedby'?: string;
  'aria-invalid'?: true;
}

export interface FormFieldProps {
  /** Label next to the control. */
  label: ReactNode;
  /** Help text under the control. */
  hint?: ReactNode;
  /** Error message. Marks the control invalid and replaces the hint. */
  error?: ReactNode;
  /** Marks the field as required. */
  required?: boolean;
  /** Fill the width of the container. */
  fullWidth?: boolean;
  /** Id for the control. Generated when left out. */
  id?: string;
  /** The control, or a function that places the props itself. */
  children: ReactElement | ((control: FormFieldControlProps) => ReactNode);
  /** Extra classes for the outermost element. */
  className?: string;
}

/**
 * Label, hint and error around a control that doesn't come from this library.
 * The library's own fields take `label`, `hint` and `error` directly.
 */
export function FormField({
  label,
  hint,
  error,
  required,
  fullWidth,
  id,
  children,
  className,
}: FormFieldProps) {
  const child = isValidElement<Partial<FormFieldControlProps>>(children) ? children : null;
  const ids = useFieldIds({
    id: id ?? child?.props.id,
    hint,
    error,
    describedBy: child?.props['aria-describedby'],
  });
  const control: FormFieldControlProps = {
    id: ids.controlId,
    required,
    'aria-describedby': ids.describedBy,
    'aria-invalid': ids.invalid || undefined,
  };

  return (
    <FieldFrame {...{ ids, label, hint, error, required, fullWidth, className }}>
      {typeof children === 'function'
        ? children(control)
        : cloneElement(Children.only(children), control)}
    </FieldFrame>
  );
}

FormField.displayName = 'FormField';
