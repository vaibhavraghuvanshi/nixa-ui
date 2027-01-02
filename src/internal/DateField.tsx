import { forwardRef, useRef, type ReactNode } from 'react';
import type { InputVariant } from '../components/Input';
import { cn } from '../utils/cn';
import { joinIds, useMergedRefs } from '../utils/compose';
import { BodyPortal } from './BodyPortal';
import { FieldFrame, fieldControlClass, fieldStyles, useFieldIds, type FieldProps } from './Field';
import floating from './floating.module.css';
import { CalendarIcon, CloseIcon } from './icons';
import { useOverlay } from './useOverlay';
import { usePosition, type Placement } from './usePosition';
import { usePresence } from './usePresence';
import styles from './DateField.module.css';

export interface DateFieldProps extends FieldProps {
  id?: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** The chosen value, written out. */
  text: string | null;
  placeholder: string;
  /** Names the calendar's dialog. */
  popupLabel: string;
  clearLabel: string;
  /** Shows the clear button. */
  onClear?: () => void;
  disabled: boolean;
  required?: boolean;
  variant?: InputVariant;
  placement: Placement;
  className?: string;
  /** Hidden inputs, for forms. */
  inputs?: ReactNode;
  /** The calendar. */
  children: ReactNode;
}

/** A field that opens a calendar, shared by the date pickers. */
export const DateField = forwardRef<HTMLButtonElement, DateFieldProps>(
  (
    {
      label,
      hint,
      error,
      size = 'md',
      variant,
      fullWidth = false,
      id,
      open,
      onOpenChange,
      text,
      placeholder,
      popupLabel,
      clearLabel,
      onClear,
      disabled,
      required,
      placement,
      className,
      inputs,
      children,
    },
    ref,
  ) => {
    const ids = useFieldIds({ id, hint, error });
    const triggerRef = useRef<HTMLButtonElement>(null);
    const mergedRef = useMergedRefs(ref, triggerRef);
    const presence = usePresence<HTMLDivElement>(open);
    const popupId = `${ids.controlId}-calendar`;

    usePosition({
      open: presence.present,
      anchorRef: triggerRef,
      floatingRef: presence.ref,
      placement,
    });
    useOverlay({
      open,
      contentRef: presence.ref,
      triggerRef,
      onEscape: (event) => {
        event.preventDefault();
        onOpenChange(false);
      },
      onOutside: () => onOpenChange(false),
      initialFocus: true,
    });

    return (
      <FieldFrame
        ids={ids}
        label={label}
        hint={hint}
        error={error}
        required={required}
        fullWidth={fullWidth}
        className={className}
      >
        <div className={styles.control}>
          <button
            ref={mergedRef}
            id={ids.controlId}
            type="button"
            className={cn(
              fieldControlClass({ size, variant, invalid: ids.invalid, disabled }),
              fieldStyles.trigger,
              styles.trigger,
              fullWidth && styles.fullWidth,
              onClear && styles.withClear,
            )}
            disabled={disabled}
            onClick={() => onOpenChange(!open)}
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls={open ? popupId : undefined}
            aria-labelledby={label ? joinIds(ids.labelId, ids.controlId) : undefined}
            aria-describedby={ids.describedBy}
          >
            <CalendarIcon className={styles.icon} />
            <span className={cn(styles.value, !text && fieldStyles.placeholder)}>
              {text ?? placeholder}
            </span>
          </button>
          {onClear && (
            <button
              type="button"
              className={styles.clear}
              aria-label={clearLabel}
              onClick={() => {
                onClear();
                triggerRef.current?.focus();
              }}
            >
              <CloseIcon size={14} />
            </button>
          )}
        </div>
        {inputs}
        {presence.present && (
          <BodyPortal>
            <div
              ref={presence.ref}
              id={popupId}
              role="dialog"
              aria-label={popupLabel}
              tabIndex={-1}
              className={cn(floating.surface, styles.popup)}
              data-state={presence.state}
            >
              {children}
            </div>
          </BodyPortal>
        )}
      </FieldFrame>
    );
  },
);

DateField.displayName = 'DateField';
