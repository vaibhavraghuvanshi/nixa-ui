import { forwardRef, useRef, useState } from 'react';
import { FieldControl, FieldFrame, fieldStyles, useFieldIds } from '../../internal/Field';
import { useIsomorphicLayoutEffect } from '../../internal/useIsomorphicLayoutEffect';
import { cn } from '../../utils/cn';
import { useMergedRefs } from '../../utils/compose';
import type { TextareaProps } from './Textarea.types';
import styles from './Textarea.module.css';

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      hint,
      error,
      size = 'md',
      variant,
      fullWidth = false,
      className,
      id,
      disabled,
      required,
      rows = 3,
      resize = 'vertical',
      autoResize = false,
      showCount = false,
      maxLength,
      value,
      defaultValue,
      onChange,
      'aria-describedby': describedBy,
      ...rest
    },
    ref,
  ) => {
    const innerRef = useRef<HTMLTextAreaElement>(null);
    const mergedRef = useMergedRefs(ref, innerRef);
    const [internalLength, setInternalLength] = useState(String(defaultValue ?? '').length);
    const length = value !== undefined ? String(value).length : internalLength;
    const ids = useFieldIds({ id, hint, error, describedBy });

    useIsomorphicLayoutEffect(() => {
      const node = innerRef.current;
      if (!autoResize || !node) return;
      node.style.height = 'auto';
      node.style.height = `${node.scrollHeight}px`;
    }, [autoResize, value, length]);

    const canResize = !autoResize && resize !== false && resize !== 'none';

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
          className={cn(fieldStyles.multiline, styles.control, styles[size])}
        >
          <textarea
            ref={mergedRef}
            id={ids.controlId}
            rows={rows}
            className={cn(
              fieldStyles.input,
              styles.textarea,
              !canResize && styles.resizeNone,
              canResize && resize === true && styles.resizeBoth,
              className,
            )}
            disabled={disabled}
            required={required}
            maxLength={maxLength}
            value={value}
            defaultValue={defaultValue}
            onChange={(event) => {
              setInternalLength(event.target.value.length);
              onChange?.(event);
            }}
            aria-invalid={ids.invalid || undefined}
            aria-describedby={ids.describedBy}
            {...rest}
          />
        </FieldControl>
        {showCount && (
          <span className={styles.count} aria-hidden="true">
            {maxLength ? `${length}/${maxLength}` : length}
          </span>
        )}
      </FieldFrame>
    );
  },
);

Textarea.displayName = 'Textarea';

export type { TextareaProps } from './Textarea.types';
